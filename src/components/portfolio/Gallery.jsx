import { useEffect, useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, Download, Images, ZoomIn } from 'lucide-react'
import { download, fetchFile } from '../../utils/api'
import { isImage } from '../../../shared/config'

function Photo({item,file,privateView,active}) {
  const [image,setImage] = useState(null)
  useEffect(()=>{
    let live=true, url
    fetchFile(item,file,privateView).then(blob=>{
      if(!live)return
      url=URL.createObjectURL(blob)
      setImage({url,blob})
    }).catch(()=>{if(live)setImage({error:true})})
    return ()=>{live=false;if(url)URL.revokeObjectURL(url)}
  },[file,item,privateView])
  if(!image)return <span className="p-6">Loading…</span>
  if(image.error)return <span className="p-6">Image unavailable</span>
  return <>
    <img src={image.url} alt={file.name} onError={()=>setImage({error:true})}/>
    {active && <div className="file-bar"><strong className="truncate">{file.name}</strong><button className="secondary" onClick={()=>download(image.blob,file.name)}><Download size={15}/> Download</button></div>}
  </>
}

export default function Gallery({item,privateView}) {
  const photos=item.files.filter(isImage)
  const [index,setIndex]=useState(photos.length===1?0:null)
  const [zoom,setZoom]=useState(false)
  const change=i=>{setZoom(false);setIndex(i===null?null:(i+photos.length)%photos.length)}
  const total=photos.length
  useEffect(()=>{
    if(index===null || total<2)return
    function key(event) {
      if(event.key==='ArrowLeft' || event.key==='ArrowRight') {
        setZoom(false)
        setIndex(i=>(i+(event.key==='ArrowLeft'?-1:1)+total)%total)
      }
    }
    window.addEventListener('keydown',key)
    return ()=>window.removeEventListener('keydown',key)
  },[index,total])
  if(index===null)return <>
    <div className="file-bar"><strong className="flex items-center gap-2"><Images size={18}/>{total} project images</strong><span className="text-sm text-slate-500">Select to enlarge</span></div>
    <div className={'photo-grid '+(total%2?'odd':'')}>
      {photos.map((f,i)=><button className="photo-tile" key={f.id} onClick={()=>change(i)} aria-label={'View '+f.name}>
        <Photo item={item} file={f} privateView={privateView}/><span>{i+1} <ZoomIn size={16}/></span>
      </button>)}
    </div>
  </>
  const file=photos[index]
  return <div className="photo-viewer">
    <div className="photo-tools">
      {total>1 && <><button onClick={()=>change(null)}><ArrowLeft size={16}/> Gallery</button>
        <button aria-label="Previous image" onClick={()=>change(index-1)}><ChevronLeft size={20}/></button>
        <span>{index+1} / {total}</span>
        <button aria-label="Next image" onClick={()=>change(index+1)}><ChevronRight size={20}/></button></>}
      <button onClick={()=>setZoom(!zoom)}>{zoom?'Fit image':'Actual size'}</button>
    </div>
    <div className={'preview-pane photo-full '+(zoom?'zoomed':'')}><Photo key={file.id} item={item} file={file} privateView={privateView} active/></div>
  </div>
}
