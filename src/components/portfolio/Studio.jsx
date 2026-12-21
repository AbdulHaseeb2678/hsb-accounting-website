import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUp, Eye, File, Plus, UploadCloud, X } from 'lucide-react'
import { accepted, categories, fileSize, isImage, validateFile } from '../../../shared/config'
import { api, upload } from '../../utils/api'
import CaseStudy from './CaseStudy'
import CoverPicker from './CoverPicker'

function Editor({ initial, close, saved }) {
  const [item, setItem] = useState(initial)
  const [error,setError] = useState('')
  const [busy,setBusy] = useState('')
  const [preview,setPreview] = useState(false)
  const [confirmed,setConfirmed] = useState(false)
  useEffect(() => {
    if (item === initial) return
    const warn = event => { event.preventDefault(); event.returnValue = true }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [item,initial])
  function update(patch) {
    setItem(current => {
      const next = {...current,...patch}
      if (next.coverId && !next.files.some(f=>f.id===next.coverId)) next.coverId=null
      return next
    })
    setConfirmed(false)
  }
  function change(key, value) { update({[key]:value}) }
  const add = files => {
    const incoming = Array.from(files)
    if (incoming.length + item.files.length > 10) return setError('A project can contain up to ten files.')
    for (const file of incoming) {
      const message = validateFile(file)
      if (message) return setError(file.name+' — '+message)
    }
    setError('')
    change('files', [...item.files,...incoming.map(local => ({ id: crypto.randomUUID(), name:local.name, size:local.size, local }))])
  }
  async function save(published) {
    setBusy('Saving…')
    setError('')
    const files = [...item.files]
    let cover = item.cover
    try {
      for (let i=0; i<files.length; i++) {
        if (files[i].local) {
          const message = 'Uploading '+files[i].name
          setBusy(message)
          files[i] = await upload('work', item.id, files[i].local, n => setBusy(message+' · '+n+'%'))
        }
      }
      if (cover?.local) {
        setBusy('Uploading display image…')
        cover = await upload('work', item.id, cover.local, n=>setBusy('Uploading display image · '+n+'%'))
      }
      const coverId = files[item.files.findIndex(f=>f.id===item.coverId)]?.id || null
      setBusy('Saving project…')
      await api('saveProject', { projectId:item.id, version:item.version, project:{ ...item, files, cover, coverId, published }, confirmed })
      saved(published ? 'Project published.' : 'Draft saved.')
    } catch (e) { setError(e.message) }
    finally { setBusy('') }
  }
  const field = (name,label,limit,placeholder,rows) => {
    const Input = rows ? 'textarea' : 'input'
    return <label className="field">{label}<Input value={item[name]} onChange={e => change(name,e.target.value)} maxLength={limit} placeholder={placeholder} rows={rows} required={['title','summary'].includes(name)}/></label>
  }
  if (preview) return <><button className="secondary mb-10" onClick={() => setPreview(false)}><ArrowLeft size={16}/> Return to editor</button><CaseStudy privateView item={item}/></>
  return <form className="editor" onSubmit={e => { e.preventDefault(); save(e.nativeEvent.submitter?.value === 'publish') }}>
    <fieldset disabled={!!busy}>
      <div className="toolbar">
        <button type="button" className="text-sm font-bold flex items-center gap-2" onClick={() => { if(item===initial || confirm('Discard unsaved edits?')) close() }}><ArrowLeft size={17}/> Projects</button>
        <button type="button" className="secondary" onClick={() => setPreview(true)}><Eye size={17}/> Preview</button>
      </div>
      <h2 className="text-3xl font-bold mb-6">{initial.version?'Edit project':'New project'}</h2>
      <div className="editor-grid">
        <div className="panel space-y-5">
          {field('title','Project title',90,'e.g. Monthly management report')}
          <label className="field">Category<select value={item.category} onChange={e=>change('category',e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
          {field('summary','Summary',280,'What problem did the project solve?',3)}
          {field('tools','Tools and skills',120,'Excel, Power Query, Xero')}
          {field('approach','Approach',3000,'Describe your process and the decisions you made.',5)}
          {field('outcome','Outcome',1500,'Explain what changed or what you learned.',4)}
        </div>
        <div className="space-y-5">
          <CoverPicker item={item} update={update} busy={busy}/>
          <div className="panel">
            <h3 className="text-xl font-bold mb-3">Project files</h3>
            <label className="drop" onDragOver={e => e.preventDefault()} onDrop={e => {e.preventDefault();if(!busy)add(e.dataTransfer.files)}}>
              <UploadCloud/><strong>Drop files or browse</strong><span>Excel, CSV, images, HTML, PDF, video and more</span><span>10 files · 25 MB each</span>
              <input type="file" aria-label="Project files" className="sr-only" accept={accepted} multiple onChange={e => {add(e.target.files); e.target.value=''}}/>
            </label>
            <p className="text-sm text-slate-500 mt-4">Move a file to the top to open it first. Multiple images appear together in a gallery.</p>
            {item.files.map((f,i) => <div className="file-entry" key={f.id}>
              <File size={18}/><div className="min-w-0 flex-1"><strong className="block truncate">{f.name}</strong><small>{fileSize(f.size)} {!item.cover && (item.coverId ? item.coverId===f.id : item.files.find(isImage)===f) && '· Display image'}</small></div>
              {i>0 && <button type="button" aria-label={'Move up '+f.name} onClick={() => {
                const next = [...item.files]; next.splice(i,1);next.splice(i-1,0,f); change('files',next)
              }}><ArrowUp size={18}/></button>}
              <button type="button" aria-label={'Remove '+f.name} onClick={() => change('files',item.files.filter(entry => entry!==f))}><X size={18}/></button>
            </div>)}
          </div>
          <div className="panel space-y-5 text-sm leading-6">
            <label className="flex gap-3 items-start"><input className="mt-1" type="checkbox" checked={item.featured} onChange={e=>change('featured',e.target.checked)}/> Feature this project at the top of the portfolio.</label>
            <label className="flex gap-3 items-start"><input className="mt-1" type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/> I have permission to share all files publicly. I’ve removed confidential information, including hidden worksheets and metadata. Visitors will be able to download the originals.</label>
            <div className="actions">
              <button className="secondary" type="submit" value="draft">{initial.published?'Move to drafts':'Save draft'}</button>
              <button className="primary" type="submit" value="publish" disabled={!confirmed || !item.files.length}>{initial.published?'Update live project':'Publish'}</button>
            </div>
            {initial.published && <p>Moving to drafts also removes the current project from the public gallery.</p>}
            {busy && <p role="status">{busy}</p>}
          </div>
          {error && <p className="notice" role="alert">{error}</p>}
        </div>
      </div>
    </fieldset>
  </form>
}

export default function Studio({ projects, refresh }) {
  const [edit,setEdit] = useState(null)
  const [error,setError] = useState('')
  const select = item => { setEdit(item); window.scrollTo(0,0) }
  if (edit) return <Editor initial={edit} close={() => select(null)} saved={message => {select(null);refresh(message)}}/>
  return <>
    <div className="toolbar"><h2 className="text-2xl font-bold">Your projects</h2><div className="actions"><a className="secondary" href="/portfolio">View portfolio</a>
      <button className="primary" onClick={() => select({ id:crypto.randomUUID(),version:0,title:'',summary:'',category:categories[0],tools:'',approach:'',outcome:'',featured:false,files:[] })}><Plus size={17}/>New project</button></div></div>
    {error && <p className="notice" role="alert">{error}</p>}
    {!projects.length && <div className="panel text-center py-14"><h3 className="text-xl font-bold">Create your first case study</h3><p className="mt-3 text-slate-600">Publish a project to replace the illustrative examples in your public portfolio.</p></div>}
    {projects.map(item => <div className="panel toolbar" key={item.id}>
      <div><p className="eyebrow">{item.published?'Published':'Private draft'} {item.featured && ' · Featured'}</p><h3 className="text-xl font-bold mt-2">{item.title}</h3><small>{item.files.length} files</small></div>
      <div className="actions">
        {item.published && <a href={'/portfolio/'+item.id}>View</a>}
        <button className="secondary" onClick={()=>select(item)}>Edit</button>
        <button className="text-red-700" onClick={async () => {
          if(!confirm('Delete this project and all its files?')) return
          try {await api('deleteProject',{projectId:item.id,version:item.version});refresh('Project deleted.')} catch(e){setError(e.message)}
        }}>Delete</button>
      </div>
    </div>)}
  </>
}
