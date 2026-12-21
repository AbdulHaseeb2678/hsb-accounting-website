import { useEffect, useState } from 'react'
import { Download, FileText, Maximize2, Minimize2 } from 'lucide-react'
import { extension, isImage, fileSize } from '../../../shared/config'
import { fetchFile, download } from '../../utils/api'

function Sheet({ sheets }) {
  const [index, setIndex] = useState(0)
  const rows = sheets[index]?.data || []
  if (!sheets.length) return <p className="p-8">No sheets found.</p>
  return <div className="sheet">
    <div className="sheet-tabs">{sheets.map((sheet, i) => <button key={i} aria-pressed={index===i} onClick={() => setIndex(i)}>{sheet.sheet || sheet.name || 'Sheet '+(i+1)}</button>)}</div>
    <div className="sheet-scroll">
      <table><tbody>{rows.slice(0,200).map((row,i) => <tr key={i}><th scope="row">{i+1}</th>{row.slice(0,40).map((cell,j) =>
        <td key={j}>{cell instanceof Date ? cell.toISOString().slice(0,10) : String(cell ?? '')}</td>)}</tr>)}</tbody></table>
    </div>
    <p className="text-xs p-3 text-slate-500">Values only · Preview limited to 200 rows and 40 columns per sheet</p>
  </div>
}

async function prepare(file, blob) {
  const ext = extension(file.name)
  if (ext === 'xlsx') {
    const { default: read } = await import('read-excel-file/browser')
    return { sheets: await read(blob) }
  }
  if (ext === 'csv' || ext === 'tsv') {
    const { default: parser } = await import('papaparse')
    const { data } = parser.parse(await blob.text(), { preview: 200, skipEmptyLines: true })
    return { sheets: [{ sheet: file.name, data }] }
  }
  if (ext === 'html' || ext === 'htm') {
    const { default: purifier } = await import('dompurify')
    const clean = purifier.sanitize(await blob.text(), {
      WHOLE_DOCUMENT: true, FORBID_TAGS:['meta','link','form','base','iframe','object','embed','script','animate','set'],
      FORBID_ATTR:['href','xlink:href','srcset','action','target']
    })
    const policy = "default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:; form-action 'none'; base-uri 'none'"
    return { html: '<!doctype html><meta http-equiv="Content-Security-Policy" content="'+policy+'">' + clean }
  }
  if (ext === 'txt') return { text: await blob.slice(0,150000).text() }
  const mime = isImage(file) ? 'image/'+(ext === 'jpg' ? 'jpeg' : ext) : ({pdf:'application/pdf',mp4:'video/mp4',webm:'video/webm'})[ext]
  if (!mime) return { message:'Download the original to open it in its native app.' }
  return { url: URL.createObjectURL(new Blob([blob], { type: mime })), mime }
}

function Viewer({ item, file, privateView }) {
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
    <div className="file-bar">
      <div className="min-w-0"><strong className="block truncate">{file.name}</strong><small>{fileSize(file.size)}</small></div>
      {state.blob && <button className="secondary" onClick={() => download(state.blob, file.name)}><Download size={16}/> Download</button>}
    </div>
    <div className="preview-pane">
      {state.message ? <p className="p-10 text-center">{state.message}</p> :
        state.sheets ? <Sheet sheets={state.sheets}/> :
        state.html ? <><iframe title={file.name} sandbox="" referrerPolicy="no-referrer" srcDoc={state.html}/><small className="block p-3">Static HTML preview · Scripts and external assets are disabled.</small></> :
        state.mime === 'application/pdf' ? <iframe title={file.name} src={state.url}/> :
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
  const file = item.files[index] || item.files[0]
  if (!file) return null
  return <section className={'viewer ' + (expanded ? 'expanded' : '')}>
    <div className="viewer-top"><div className="file-tabs">{item.files.map((f,i) => <button key={f.id} onClick={() => setIndex(i)} aria-pressed={file.id === f.id}><FileText size={15}/><span className="truncate">{f.name}</span></button>)}</div>
      <button className="p-2" onClick={() => setExpanded(!expanded)} aria-label={expanded?'Exit expanded view':'Expand preview'}>{expanded?<Minimize2 size={20}/>:<Maximize2 size={20}/>}</button></div>
    <Viewer key={file.id} item={item} file={file} privateView={privateView}/>
  </section>
}
