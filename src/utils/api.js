import { auth } from './firebase'
import { validateFile } from '../../shared/config'
const url = '/api/workspace'
async function headers() {
  const token = await auth.currentUser?.getIdToken()
  return token ? { Authorization: 'Bearer ' + token } : {}
}
export async function api(action, body = {}, guest = false) {
  const res = await fetch(url, {
    method: 'POST', headers: { 'Content-Type':'application/json', ...guest ? {} : await headers() },
    body: JSON.stringify({ action, ...body })
  })
  const result = await res.json().catch(() => null)
  if (!res.ok || !result) throw new Error(result?.error || 'Cannot reach storage. Try again.')
  return result
}
export async function upload(scope, group, file, progress) {
  const error = validateFile(file)
  if (error) throw new Error(error)
  const { upload: uploadBlob } = await import('@vercel/blob/client')
  const id = crypto.randomUUID()
  await uploadBlob([scope, group, id].join('/'), file, {
    access: 'private', handleUploadUrl: url, headers: await headers(), contentType: 'application/octet-stream',
    onUploadProgress: e => progress?.(Math.round(e.percentage))
  })
  return { id, name: file.name, size: file.size }
}
export async function fetchFile(item, file, privateView = false, client = false) {
  if (file.local) return file.local
  const { presignedUrl } = await api(client ? 'document' : 'file',
    { [client ? 'clientId' : 'projectId']: item.id, fileId: file.id }, !(privateView || client))
  const res = await fetch(presignedUrl, { cache: 'no-store' })
  if (!res.ok) throw new Error('Could not open the file. Try again.')
  return res.blob()
}
export function download(blob, name) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 60000)
}
