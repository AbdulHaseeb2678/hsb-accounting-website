import { categories, validateFile, ownerEmail, isImage } from '../shared/config.js'

export function check(condition, message = 'Access denied.', status = 403) {
  if (!condition) throw Object.assign(new Error(message), { status })
}
export function viewer(claims, ownerUid) {
  const email = claims?.email?.toLowerCase()
  check(email && claims.email_verified === true, 'Verify your email first.')
  const provider = claims.firebase?.sign_in_provider
  const owner = Boolean(ownerUid && claims.sub === ownerUid && email === ownerEmail &&
    (provider === 'google.com' || provider === 'password'))
  return { email, owner }
}

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/
function id(value) {
  check(typeof value === 'string' && uuid.test(value), 'Invalid identifier.', 400)
  return value
}
function field(value, length, required = false) {
  check(typeof value === 'string' && value.length <= length && (!required || value.trim()), 'Check your project fields.', 400)
  return value.trim()
}
function fileInfo(file) {
  const error = validateFile(file)
  check(!error, error, 400)
  return { id: id(file.id), name: file.name, size: file.size }
}
function assets(project) {
  if (!project) return []
  return project.cover ? [...project.files, project.cover] : project.files
}
export function pathFor(scope, group, file) {
  check(['work','clients'].includes(scope))
  return [scope, id(group), id(file)].join('/')
}

// All object paths are derived from validated IDs. Private client records never enter a public response.
export async function workspace(db, user, body) {
  const { action } = body
  const { projects, clients } = db.data
  const mine = clients.filter(c => c.email === user?.email)
  const client = (user?.owner ? clients : mine).find(c => c.id === body.clientId)
  const project = projects.find(p => p.id === body.projectId)
  const canRead = project && (project.published || user?.owner)
  if (action === 'public') return projects.filter(p => p.published)
  if (action === 'file') {
    check(canRead && assets(project).some(f => f.id === body.fileId), 'File unavailable.', 404)
    return db.download(pathFor('work', project.id, body.fileId))
  }
  check(user, 'Sign in to continue.', 401)
  if (action === 'dashboard') return {
    clients: user.owner ? clients : mine, owner: user.owner, projects: user.owner ? projects : []
  }
  if (action === 'blob.generate-client-token') {
    const [scope, group, file] = String(body.payload?.pathname).split('/')
    check(pathFor(scope, group, file) === body.payload.pathname)
    check(scope === 'work' ? user.owner : (user.owner ? clients : mine).some(c => c.id === group))
    return db.upload(body)
  }
  if (action === 'document') {
    check(client && client.files.some(f => f.id === body.fileId))
    return db.download(pathFor('clients', client.id, body.fileId))
  }
  if (action === 'addDocument') {
    check(client)
    const file = fileInfo(body.file)
    check(!client.files.some(f => f.id === file.id), 'File already saved.', 409)
    await db.verify(pathFor('clients', client.id, file.id), file.size)
    client.files.unshift({ ...file, report: user.owner, date: Date.now() })
    return db.save()
  }
  if (action === 'removeDocument') {
    const file = client?.files.find(f => f.id === body.fileId)
    check(file && (user.owner || !file.report))
    client.files = client.files.filter(f => f !== file)
    return db.save([pathFor('clients', client.id, file.id)])
  }
  check(user.owner)
  if (action === 'invite') {
    const email = field(body.email, 254, true).toLowerCase()
    check(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) && email !== ownerEmail, 'Enter a client email.', 400)
    check(!clients.some(c => c.email === email), 'Already added.', 409)
    clients.unshift({ id: crypto.randomUUID(), email, files: [] })
    return db.save()
  }
  if (action === 'removeClient') {
    check(client && !client.files.length, 'Remove documents first.', 409)
    db.data.clients = clients.filter(c => c !== client)
    return db.save()
  }
  if (action === 'deleteProject') {
    check(project && body.version === project.version, 'Project changed. Reload the page.', 409)
    db.data.projects = projects.filter(p => p !== project)
    return db.save(assets(project).map(f => pathFor('work', project.id, f.id)))
  }
  check(action === 'saveProject', 'Unknown operation.', 400)
  check((project?.version ?? 0) === body.version, 'Project changed. Reload the page.', 409)
  const input = body.project
  check(categories.includes(input?.category) && Array.isArray(input.files) && input.files.length <= 10, 'Check category and files.', 400)
  const files = input.files.map(fileInfo)
  // A display-only upload has its own ID and never enters the downloadable file tabs.
  const cover = input.cover ? fileInfo(input.cover) : null
  check(!cover || isImage(cover), 'Choose an image for the cover.', 400)
  const coverId = !cover && input.coverId ? id(input.coverId) : null
  check(!coverId || files.some(f => f.id === coverId && isImage(f)), 'Select a project image.', 400)
  const art = [0,1,2].includes(input.art) ? input.art : undefined
  const all = assets({files, cover})
  check(new Set(all.map(f => f.id)).size === all.length, 'Duplicate files.', 400)
  const item = {
    id: id(body.projectId), version: body.version + 1, title: field(input.title, 90, true),
    summary: field(input.summary, 280, true), category: input.category,
    tools: field(input.tools, 120), approach: field(input.approach, 3000), outcome: field(input.outcome, 1500),
    published: input.published === true, featured: input.featured === true, files, cover, coverId, art, updated: Date.now()
  }
  check(!item.published || (body.confirmed === true && files.length), 'Review files before publishing.', 400)
  await Promise.all(all.map(f => db.verify(pathFor('work', item.id, f.id), f.size)))
  const removed = assets(project).filter(f => !all.some(n => n.id === f.id))
  db.data.projects = [item, ...projects.filter(p => p !== project).map(p =>
    item.featured && item.published ? { ...p, featured: false } : p)]
  return db.save(removed.map(f => pathFor('work', item.id, f.id)))
}
