import { lazy, useEffect, useState } from 'react'
import { Download, Trash2, UploadCloud } from 'lucide-react'
import { sendEmailVerification } from 'firebase/auth'
import { accepted, fileSize, ownerEmail } from '../../shared/config'
import { api, upload, fetchFile, download } from '../utils/api'
const Studio = lazy(() => import('../components/portfolio/Studio'))

function Documents({ clients, owner, refresh }) {
  const [id,setId] = useState('')
  const client = clients.find(c => c.id === id) || clients[0]
  const [busy,setBusy] = useState('')
  const [error,setError] = useState('')
  async function run(task) {
    setError('');setBusy('Working…')
    try {await task()} catch(e){setError(e.message)} finally {setBusy('')}
  }
  return <fieldset className="panel" disabled={!!busy}>
    {owner && <>
      <h2 className="text-xl font-bold">Client access</h2>
      <p className="text-slate-600 my-3">Add the client’s email, then share the portal link with them separately. Access requires verification of that email.</p>
      <form className="actions mb-8" onSubmit={e => {
        e.preventDefault()
        const email = e.target.email.value
        run(async () => {await api('invite',{email});setId('');refresh('Client added.')})
      }}><input required type="email" name="email" aria-label="Client email" className="control" placeholder="client@company.com"/><button className="primary">Add client</button></form>
      {client && <label className="field mb-7">Client folder<select value={client.id} onChange={e=>setId(e.target.value)}>{clients.map(c=><option value={c.id} key={c.id}>{c.email}</option>)}</select></label>}
    </>}
    {error && <p className="notice" role="alert">{error}</p>}
    {busy && <p role="status" className="my-3">{busy}</p>}
    {client ? <>
      <label className="drop"><UploadCloud/><strong>{owner?'Share a report':'Upload documents'}</strong><span>Private to {client.email} and HSB · 25 MB per file</span>
        <input className="sr-only" type="file" multiple accept={accepted} onChange={e => {
          const files=Array.from(e.target.files);e.target.value=''
          run(async () => {
            let count=0
            try {
              for (const file of files) {
                const uploaded = await upload('clients',client.id,file,n=>setBusy(file.name+' · '+n+'%'))
                await api('addDocument',{clientId:client.id,file:uploaded})
                count++
              }
            } finally { if(count)refresh(count+' file(s) shared.') }
          })
        }}/>
      </label>
      {[false,true].map(report => {
        const list = client.files.filter(f=>f.report===report)
        return <section key={String(report)} className="mt-8"><h3 className="font-bold mb-3">{report?'Reports from HSB':'Client uploads'} ({list.length})</h3>
          {!list.length && <p className="text-slate-500 text-sm">No files here yet.</p>}
          {list.map(f => <div className="file-entry" key={f.id}>
            <div className="min-w-0 flex-1"><strong className="truncate block">{f.name}</strong><small>{fileSize(f.size)} · {new Date(f.date).toLocaleDateString()}</small></div>
            <button aria-label={'Download '+f.name} onClick={() => run(async () => download(await fetchFile(client,f,true,true),f.name))}><Download size={19}/></button>
            {(owner || !report) && <button aria-label={'Delete '+f.name} onClick={() => { if(confirm('Remove '+f.name+' from this folder?'))run(async()=>{await api('removeDocument',{clientId:client.id,fileId:f.id});refresh('File removed.')}) }}><Trash2 size={18}/></button>}
          </div>)}
        </section>
      })}
      {owner && !client.files.length && <button className="mt-8 text-red-700" onClick={() => {
        if(confirm('Remove access for '+client.email+'?')) run(async()=>{await api('removeClient',{clientId:client.id});refresh('Client removed.')})
      }}>Remove client access</button>}
    </> : !owner && <div><h2 className="font-bold mb-3 text-2xl">Your documents and reports</h2>
      <p className="mb-4 text-slate-600">Once HSB connects your account, you can share documents and view your reports here.</p>
      <a className="underline" href={'mailto:'+ownerEmail+'?subject=Client%20portal%20access'}>Request access from HSB</a></div>}
  </fieldset>
}

export default function Dashboard({ user, logout }) {
  const [data,setData] = useState(null)
  const [message,setMessage] = useState('')
  const [tab,setTab] = useState(() => location.hash === '#clients' ? 'clients' : 'studio')
  useEffect(() => {
    document.title = (data?.owner ? 'Owner workspace' : 'Client dashboard') + ' | HSB Accounting & Advisory'
  }, [data?.owner])
  function refresh(message) {
    api('dashboard').then(result => {setData(result);setMessage(message)}).catch(e => setMessage(e.message))
  }
  useEffect(() => { if(user.emailVerified) refresh('') }, [user])
  return <div className="portal"><div className="wrap py-12">
    <p className="eyebrow">{!data ? 'Account' : data.owner ? 'Owner workspace' : 'Client dashboard'}</p>
    <div className="toolbar mt-3"><h1 className="text-xl font-bold break-all">{user.email}</h1><button className="secondary" onClick={logout}>Sign out</button></div>
    {message && <p className="notice mb-5" role="status">{message}</p>}
    {!user.emailVerified ? <section className="panel"><h2 className="font-bold text-xl">Verify your email to continue</h2>
      <p className="my-4">Open the verification link in your email, then refresh this page.</p>
      <div className="actions"><button className="primary" onClick={() => location.reload()}>Refresh</button>
        <button className="secondary" onClick={() => sendEmailVerification(user).then(()=>setMessage('Verification sent.')).catch(()=>setMessage('Please wait before requesting another link.'))}>Resend email</button></div></section>
      : !data ? message ? <button className="secondary" onClick={()=>refresh('')}>Retry</button> : <p>Loading workspace…</p>
      : <>

        {data.owner && <div className="filters mb-9"><button aria-pressed={tab==='studio'} onClick={()=>setTab('studio')}>Portfolio studio</button><button aria-pressed={tab==='clients'} onClick={()=>{ if(!document.querySelector('.editor, .case') || confirm('Leave the project and discard unsaved edits?')) setTab('clients') }}>Client folders</button></div>}
        {data.owner && tab==='studio' ? <Studio projects={data.projects} refresh={refresh}/> : <Documents clients={data.clients} owner={data.owner} refresh={refresh}/>}
      </>}
  </div></div>
}
