import process from 'node:process'
import { get, put, del, head, issueSignedToken, presignUrl } from '@vercel/blob'
import { handleUpload } from '@vercel/blob/client'
import { createRemoteJWKSet, jwtVerify } from 'jose'
import { projectId, maxSize } from '../shared/config.js'
import { check, viewer, workspace } from '../server/workspace.js'

const keys = createRemoteJWKSet(new URL('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com'))


async function identify(header) {
  if (!header) return null
  let claims
  try {
    const result = await jwtVerify(header.replace(/^Bearer /, ''), keys, {
      algorithms: ['RS256'], audience: projectId, issuer: 'https://securetoken.google.com/' + projectId,
      requiredClaims: ['exp','iat','sub','auth_time']
    })
    claims = result.payload
  } catch {
    check(false, 'Please sign in again.', 401)
  }
  const now = Date.now()/1000
  check(claims.sub && claims.sub.length <= 128 && claims.iat <= now && claims.auth_time <= now)
  return viewer(claims, process.env.HSB_OWNER_UID)
}

export async function openStore(index = 'private/workspace-v1.json') {
  const current = await get(index, { access: 'private', useCache: false })
  const data = current ? await new Response(current.stream).json() : { projects: [], clients: [] }
  return {
    data,
    async save(remove = []) {
      const json = JSON.stringify(data)
      check(json.length <= 2000000, 'Workspace metadata is full. Contact HSB.', 409)
      try {
        await put(index, json, { access: 'private', contentType: 'application/json',
          ...(current ? { ifMatch: current.blob.etag } : { allowOverwrite: false }) })
      } catch (error) {
        if (/precondition|already exists/i.test(error.message)) check(false, 'Another edit was saved. Reload and try again.', 409)
        throw error
      }
      if (remove.length) await del(remove)
      return { saved: true }
    },
    async verify(path, size) {
      const file = await head(path)
      check(file.size === size && file.pathname === path, 'Upload incomplete. Try again.', 400)
    },
    async download(pathname) {
      const token = await issueSignedToken({ pathname, operations: ['get'], validUntil: Date.now()+120000 })
      return presignUrl(token, { operation: 'get', access: 'private', pathname })
    },
    upload(body) {
      return handleUpload({
        body,
        async onBeforeGenerateToken() {
          return { maximumSizeInBytes: maxSize, validUntil: Date.now()+600000, allowOverwrite: false, addRandomSuffix: false }
        }
      })
    }
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control','private, no-store')
  res.setHeader('Content-Type','application/json')
  try {
    check(req.method === 'POST', 'POST required.', 405)
    const body = req.body
    check(body && typeof body === 'object', 'Invalid request.', 400)
    const user = await identify(req.headers.authorization)
    const action = body.type || body.action
    check(user || ['public','file'].includes(action), 'Sign in first.', 401)
    const result = await workspace(await openStore(), user, { ...body, action })
    res.end(JSON.stringify(result))
  } catch (error) {
    const safe = Number.isInteger(error.status) && error.status >= 400 && error.status < 500
    if (!safe) console.error('Workspace request failed', error.name, error.code)
    res.statusCode = safe ? error.status : 503
    res.end(JSON.stringify({ error: safe ? error.message : 'File storage is unavailable. Please try again shortly.' }))
  }
}
