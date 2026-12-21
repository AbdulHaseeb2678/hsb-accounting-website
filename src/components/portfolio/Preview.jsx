import { lazy, Suspense, useEffect, useState } from 'react'
import { Download, FileText, Maximize2, Minimize2, Images, FileSpreadsheet, RotateCcw } from 'lucide-react'
import { extension, isImage, fileSize } from '../../../shared/config'
import { fetchFile, download } from '../../utils/api'

import Workbook from './Workbook'
import Gallery from './Gallery'
import './viewers.css'
const PdfViewer = lazy(() => import('./PdfViewer'))

async function prepare(file, blob) {
  const ext = extension(file.name)
  if (['xlsx','xls','ods','csv','tsv'].includes(ext)) return { workbook:true }
  if (ext==='pdf') return {pdf:true}
  if (ext === 'html' || ext === 'htm') {
    // Only render inside the opaque sandbox below. A self-contained demo can draw
    // its UI without receiving this site's origin, credentials or storage.
    const policy = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'; frame-src 'none'; object-src 'none'; worker-src 'none'"
    const html = (await blob.text()).replace(/^\s*<!doctype[^>]*>/i, '')
    const prefix = '<!doctype html><meta http-equiv="Content-Security-Policy" content="'+policy+'"><meta name="referrer" content="no-referrer">'
    // Some local apps require storage even to render their initial view.
    const storage = /\bindexedDB\b/i.test(html) ? (await import('virtual:demo-storage')).default : ''
    return { html: prefix + (storage ? '<script>'+storage+'</script>' : '') + html }
  }
  if (ext === 'txt') return { text: await blob.slice(0,150000).text() }
  const mime = ({mp4:'video/mp4',webm:'video/webm'})[ext]
  if (!mime) return { message:'Download the original to open it in its native app.' }
  return { url: URL.createObjectURL(new Blob([blob], { type: mime })), mime }
}

function Viewer({ item, file, privateView, expandButton }) {
  const [revision,restart] = useState(0)
  const [state, setState] = useState({})
  useEffect(() => {
    let live = true, url
    fetchFile(item, file, privateView).then(async blob => {
      let view
      try { view = await prepare(file, blob) }
      catch { view = { message:'Preview unavailable. You can still download this file.' } }
      url = view.url
      if (live) setState({ blob, ...view })
      else if (url) URL.revokeObjectURL(url)
    }).catch(() => { if (live) setState({ message:'Could not load this file. Please refresh and try again.' }) })
    return () => { live = false; if (url) URL.revokeObjectURL(url) }
  }, [item, file, privateView])
  return <>
    <div className="file-bar file-heading">
      <div className="file-heading-name"><strong>{file.name}</strong><small>{fileSize(file.size)}</small></div>
      {state.html && <button onClick={()=>restart(n=>n+1)} title="Restart demo" aria-label="Restart demo"><RotateCcw size={17}/></button>}
      {state.blob && <button className="secondary" aria-label="Download original" onClick={() => download(state.blob, file.name)}><Download size={16}/><span className="hidden sm:inline">Download</span></button>}
      {expandButton}
    </div>
    <div className="preview-pane">
      {state.message ? <p className="p-10 text-center">{state.message}</p> :
        state.workbook ? <Workbook blob={state.blob}/> :
        state.html ? <>
          <iframe className="html-demo" key={revision} title={file.name} sandbox="allow-scripts" referrerPolicy="no-referrer"
            allow="camera 'none'; microphone 'none'; geolocation 'none'; clipboard-read 'none'; clipboard-write 'none'" srcDoc={state.html}/>
          <small className="work-note block">Interactive preview · Changes are temporary. Use sample data only.</small>
        </> :
        state.pdf ? <Suspense fallback={<p className="p-10">Opening PDF…</p>}><PdfViewer blob={state.blob}/></Suspense> :
        state.mime?.startsWith('video') ? <video controls src={state.url}/> :
        state.url ? <img src={state.url} alt={file.name}/> :
        state.text !== undefined ? <pre className="p-6 overflow-auto whitespace-pre-wrap">{state.text}</pre> :
        <p className="p-12 text-center" role="status">Preparing preview…</p>}
    </div>
  </>
}

export default function Preview({ item, privateView }) {
  const [index, setIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)
  useEffect(() => {
    const close = e => { if (e.key === 'Escape') setExpanded(false) }
    window.addEventListener('keydown',close)
    return () => window.removeEventListener('keydown',close)
  }, [])
  const photos = item.files.filter(isImage)
  const tabs = item.files.filter(f=>!isImage(f) || f===photos[0])
  const file = tabs[index] || tabs[0]
  if (!file) return null
  const single = tabs.length===1 && !isImage(file)
  const expandButton = <button className="p-2" onClick={() => setExpanded(!expanded)} aria-label={expanded?'Exit expanded view':'Expand preview'}>{expanded?<Minimize2 size={20}/>:<Maximize2 size={20}/>}</button>
  return <section className={'viewer ' + (expanded ? 'expanded' : '')}>
    {!single && <div className="viewer-top"><div className="file-tabs">{tabs.map((f,i) => <button key={f.id} onClick={() => setIndex(i)} aria-pressed={file.id === f.id}>
        {isImage(f)?<Images size={16}/>:['xls','xlsx','ods','csv','tsv'].includes(extension(f.name))?<FileSpreadsheet size={16}/>:<FileText size={16}/>}
        <span className="truncate">{isImage(f) && photos.length>1?'Gallery ('+photos.length+')':f.name}</span></button>)}</div>
      {expandButton}</div>}
    {isImage(file) ? <Gallery item={item} privateView={privateView}/> : <Viewer expandButton={single && expandButton} key={file.id} item={item} file={file} privateView={privateView}/>}
  </section>
}
