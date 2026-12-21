import test from 'node:test'
import assert from 'node:assert/strict'
import { workspace, viewer } from '../server/workspace.js'
import { ownerEmail } from '../shared/config.js'

const owner = viewer({email:ownerEmail,email_verified:true,firebase:{sign_in_provider:'google.com'}})
const client = viewer({email:'client@example.com',email_verified:true})
const stranger = viewer({email:'other@example.com',email_verified:true})
const file = {id:crypto.randomUUID(),name:'example.csv',size:100}
function session(){
  const db = {data:{clients:[],projects:[]},save:()=>true,verify:()=>true,download:path=>path,upload:()=>true}
  return (user,action,args={})=>workspace(db,user,{action,...args})
}

test('only verified Google owner manages projects',async()=>{
  assert.throws(()=>viewer({email:ownerEmail,email_verified:false}))
  const emailLogin = viewer({email:ownerEmail,email_verified:true,firebase:{sign_in_provider:'password'}})
  assert.equal(emailLogin.owner,false)
  for(const actor of [null,client,emailLogin]) await assert.rejects(session()(actor,'saveProject'))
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
