import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react'
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

GlobalWorkerOptions.workerSrc = workerUrl

export default function PdfViewer({blob}) {
  const [pdf,setPdf]=useState()
  const [number,setNumber]=useState(1)
  const [zoom,setZoom]=useState(100)
  const [width,setWidth]=useState(0)
  const [failed,setFailed]=useState(false)
  const holder=useRef(null)
  const pageBox=useRef(null)
  useEffect(()=>{
    let task,alive=true
    blob.arrayBuffer().then(data=>{
      if(!alive) return
      task=getDocument({data,isEvalSupported:false,enableXfa:false})
      return task.promise
    }).then(doc=>{if(alive)setPdf(doc)}).catch(()=>{if(alive)setFailed(true)})
    const observer=new ResizeObserver(entries=>setWidth(Math.round(entries[0].contentRect.width)))
    observer.observe(holder.current)
    return ()=>{alive=false;observer.disconnect();task?.destroy()}
  },[blob])
  useEffect(()=>{
    if(!pdf || !width) return
    let alive=true,render
    const box=pageBox.current
    pdf.getPage(number).then(page=>{
      if(!alive)return
      const scale=Math.min(1000,width-24)/page.getViewport({scale:1}).width*zoom/100
      const view=page.getViewport({scale})
      const ratio=Math.min(2,window.devicePixelRatio || 1,Math.sqrt(12000000/(view.width*view.height)))
      const canvas=document.createElement('canvas')
      canvas.width=Math.ceil(view.width*ratio)
      canvas.height=Math.ceil(view.height*ratio)
      canvas.style.width=view.width+'px'
      canvas.style.height=view.height+'px'
      canvas.setAttribute('aria-label','PDF page '+number)
      render=page.render({canvas,canvasContext:canvas.getContext('2d'),viewport:view,transform:[ratio,0,0,ratio,0,0]})
      return render.promise.then(()=>{
        if(!alive)return
        box.replaceChildren(canvas)
        box.scrollTo(0,0)
      })
    }).catch(()=>{if(alive)setFailed(true)})
    return ()=>{alive=false;render?.cancel();box.replaceChildren()}
  },[pdf,width,number,zoom])
  return <div ref={holder} className="pdf-reader">
    {failed ? <p className="p-8">Preview unavailable. Download the original PDF to open it.</p> : <>
      <div className="pdf-toolbar">
        <button disabled={number<=1} aria-label="Previous page" onClick={()=>setNumber(number-1)}><ChevronLeft size={18}/></button>
        <span aria-live="polite">{pdf ? number+' / '+pdf.numPages:'Opening PDF…'}</span>
        <button disabled={!pdf || number>=pdf.numPages} aria-label="Next page" onClick={()=>setNumber(number+1)}><ChevronRight size={18}/></button>
        <button aria-label="Zoom out" disabled={zoom<=50} onClick={()=>setZoom(zoom-25)}><Minus size={17}/></button>
        <button aria-label="Fit PDF width" onClick={()=>setZoom(100)}>{zoom}%</button>
        <button aria-label="Zoom in" disabled={zoom>=250} onClick={()=>setZoom(zoom+25)}><Plus size={17}/></button>
      </div>
      <div className="pdf-page" ref={pageBox}/>
    </>}
  </div>
}
