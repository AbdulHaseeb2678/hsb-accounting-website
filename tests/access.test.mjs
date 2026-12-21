import test from 'node:test'
import assert from 'node:assert/strict'
import { workspace, viewer } from '../server/workspace.js'
import { ownerEmail } from '../shared/config.js'

const claims = {sub:'owner-id',email:ownerEmail,email_verified:true,firebase:{sign_in_provider:'google.com'}}
const owner = viewer(claims,'owner-id')
const client = viewer({email:'client@example.com',email_verified:true})
const stranger = viewer({email:'other@example.com',email_verified:true})
const file = {id:crypto.randomUUID(),name:'example.csv',size:100}
function session(){
  const db = {data:{clients:[],projects:[]},save:()=>true,verify:()=>true,download:path=>path,upload:()=>true}
  return (user,action,args={})=>workspace(db,user,{action,...args})
}

test('verified owner can use Google or password, account identity is pinned on the server',async()=>{
  assert.throws(()=>viewer({...claims,email_verified:false},'owner-id'))
  const emailLogin = viewer({...claims,firebase:{sign_in_provider:'password'}},'owner-id')
  assert.equal(emailLogin.owner,true)
  assert.equal(owner.owner,true)
  for(const actor of [null,client,viewer(claims),viewer(claims,'another-id'),
    viewer({...claims,email:'someone@example.com'},'owner-id'),
    viewer({...claims,firebase:{sign_in_provider:'phone'}},'owner-id')]) {
    await assert.rejects(session()(actor,'invite',{email:'new@example.com'}))
    if (actor) assert.deepEqual((await session()(actor,'dashboard')).projects,[])
  }
})

test('project publication, stale edits and draft access',async()=>{
  const run=session()
  const projectId=crypto.randomUUID()
  const data={projectId,version:0,project:{title:'Test',summary:'Example',tools:'',approach:'',outcome:'',category:'Forecasting',files:[file]}}
  const target={projectId,fileId:file.id}
  await run(owner,'saveProject',data)
  assert.deepEqual(await run(null,'public'),[])
  await assert.rejects(run(null,'file',target))
  await assert.rejects(run(client,'file',target))
  await assert.rejects(run(owner,'saveProject',data))
  data.version++
  data.project.published=true
  await assert.rejects(run(owner,'saveProject',data))
  await run(owner,'saveProject',{...data,confirmed:true})
  assert.equal((await run(null,'public')).length,1)
  assert.equal(await run(null,'file',target),'work/'+projectId+'/'+file.id)
  await run(owner,'deleteProject',{projectId,version:2})
  await assert.rejects(run(null,'file',target))
})

test('client folders are isolated and reports can only be removed by HSB',async()=>{
  const run=session()
  await run(owner,'invite',{email:client.email})
  const clientId=(await run(client,'dashboard')).clients[0].id
  const target={clientId,fileId:file.id}
  await run(owner,'addDocument',{clientId,file})
  assert.deepEqual((await run(stranger,'dashboard')).clients,[])
  await assert.rejects(run(stranger,'document',target))
  await assert.rejects(run(null,'document',target))
  await assert.rejects(run(client,'removeDocument',target))
  assert.equal(await run(client,'document',target),'clients/'+clientId+'/'+file.id)
  await run(owner,'removeDocument',target)
  await run(client,'addDocument',{clientId,file})
  await run(client,'removeDocument',target)
  await run(owner,'removeClient',{clientId})
  await assert.rejects(run(client,'addDocument',{clientId,file}))
})

test('display-only image is private in drafts, separate from project files and replaceable',async()=>{
  const run=session()
  const projectId=crypto.randomUUID()
  const cover={id:crypto.randomUUID(),name:'display.webp',size:302}
  const photo={id:crypto.randomUUID(),name:'photo.png',size:503}
  const project={title:'Example',summary:'Description',category:'Bookkeeping',tools:'',approach:'',outcome:'',art:2,files:[file,photo],cover}
  const save=version=>run(owner,'saveProject',{projectId,version,project,confirmed:true})
  const target={projectId,fileId:cover.id}
  await save(0)
  await assert.rejects(run(null,'file',target))
  assert.ok(await run(owner,'file',target))
  project.published=true
  await save(1)
  const [published]=await run(null,'public')
  assert.equal(published.cover.id,cover.id)
  assert.equal(published.art,2)
  assert.equal(published.files.length,2)
  assert.ok(await run(null,'file',target))
  project.cover={...cover,name:'demo.html'}
  await assert.rejects(save(2))
  project.cover=null
  project.coverId=file.id
  await assert.rejects(save(2))
  project.coverId=photo.id
  await save(2)
  await assert.rejects(run(null,'file',target))
  assert.equal((await run(null,'public'))[0].coverId,photo.id)
})

test('uploads require folder access and valid scoped paths',async()=>{
  const run=session()
  await run(owner,'invite',{email:client.email})
  const c=(await run(client,'dashboard')).clients[0]
  const send=(user,pathname)=>run(user,'blob.generate-client-token',{payload:{pathname}})
  const path='clients/'+c.id+'/'+file.id
  await send(client,path)
  await assert.rejects(send(stranger,path))
  await assert.rejects(send(client,'work/'+c.id+'/'+file.id))
  await assert.rejects(send(owner,path+'/extra'))
  await assert.rejects(send(owner,'private/workspace-v1.json'))
  await assert.rejects(run(client,'addDocument',{clientId:c.id,file:{...file,size:999999999}}))
})
