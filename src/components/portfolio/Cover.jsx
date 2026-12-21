import { useState, useEffect } from 'react'
import { FileSpreadsheet, Files, Image as Picture, Code2 } from 'lucide-react'
import { formats, extension, isImage } from '../../../shared/config'
import { fetchFile } from '../../utils/api'
import Report from './Report'

function DisplayImage({projectId,file,privateView,fallback}) {
  const [url,setUrl] = useState('')
  const [failed,setFailed] = useState(false)
  useEffect(() => {
    let objectUrl, live = true
    fetchFile({id:projectId},file,privateView).then(blob=>{
      if (!live) return
      objectUrl = URL.createObjectURL(blob)
      setUrl(objectUrl)
    }).catch(()=>{if(live)setFailed(true)})
    return ()=>{live=false; if(objectUrl) URL.revokeObjectURL(objectUrl)}
  },[projectId,file,privateView])
  if (failed) return privateView ? <p>Could not load this image.</p> : fallback
  return <div className="display-image">{url && <img alt="" src={url} onError={()=>setFailed(true)}/>}</div>
}

export default function Cover({item,art=0,privateView=false}) {
  const file = item.cover || item.files.find(f=>f.id===item.coverId) || item.files.find(isImage)
  const kind = item.files.length ? formats[extension(item.files[0].name)] : 'Project'
  const Icon = kind === 'Image' ? Picture : kind === 'HTML' ? Code2 : ['Workbook','Spreadsheet'].includes(kind) ? FileSpreadsheet : Files
  const fallback = <div className="cover-type"><Icon size={48} strokeWidth={1.3}/><strong>{item.category}</strong><span>{kind} · HSB Accounting & Advisory</span></div>
  return <div className={'cover art-'+art}>
    {file ? <DisplayImage key={file.id} file={file} projectId={item.id} privateView={privateView} fallback={fallback}/> :
      item.example ? <Report type={art}/> : fallback}
    <span className="kind"><Icon size={14}/>{kind}</span>
  </div>
}
