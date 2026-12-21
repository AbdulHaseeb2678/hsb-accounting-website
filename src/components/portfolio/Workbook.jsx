import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, FileSpreadsheet, Minus, Plus, LockKeyhole } from 'lucide-react'

function ink(hex) {
  const [r,g,b] = hex.slice(1).match(/../g).map(s=>parseInt(s,16))
  return (299*r + 587*g + 114*b) < 140000 ? '#fff' : '#122e30'
}
export default function Workbook({ blob, name }) {
  const [page,setPage] = useState(null)
  const [selected,select] = useState(null)
  const [zoom,setZoom] = useState(100)
  const scroll = useRef(null)
  const worker = useRef(null)
  useEffect(()=>{
    const reader = new Worker(new URL('./sheet.worker.js',import.meta.url),{type:'module'})
    worker.current = reader
    let live=true
    function fail(){
      if(live) { setPage({error:true}); reader.terminate() }
    }
    const timeout=setTimeout(fail,30000)
    reader.onmessage = ({data}) => {
      clearTimeout(timeout)
      setPage(data)
      select(data.rows?.[0]?.cells[0] || null)
      scroll.current?.scrollTo(0,0)
    }
    reader.onerror=fail
    blob.arrayBuffer().then(bytes=>{
      if(live)reader.postMessage({bytes,sheetIndex:0,offset:0},[bytes])
    }).catch(fail)
    return ()=>{live=false;clearTimeout(timeout);reader.terminate()}
  },[blob])
  if(!page) return <p className="p-10 text-center" role="status">Opening workbook…</p>
  if(page.error) return <p className="p-10 text-center">This workbook could not be previewed. Download it to open in Excel.</p>
  const { tabs, sheetIndex, offset, count, rows, cols, pageSize, limited } = page
  function change(sheetIndex,offset=0) {worker.current.postMessage({sheetIndex,offset})}
  function move(event) {
    const shift = {ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[-1,0],ArrowDown:[1,0]}[event.key]
    if(!shift) return
    const row = event.target.parentElement
    const next = row.parentElement.children[row.sectionRowIndex+shift[0]]?.cells[event.target.cellIndex+shift[1]]
    if (next?.tagName==='TD') { event.preventDefault(); next.focus() }
  }
  return <div className="sheet workbook">
    <div className="excel-strip"><FileSpreadsheet size={18}/><b className="truncate">{name}</b><span/><LockKeyhole size={14}/> Read only</div>
    <div className="formula"><strong>{selected?.address}</strong><i>ƒx</i><output>{selected?.formula || selected?.value}</output></div>
    <div className="work-grid" ref={scroll}>
      <table style={{zoom:zoom/100, width:46+cols.reduce((n,c)=>n+c.width,0)}} aria-label={tabs[sheetIndex]} onKeyDown={move}>
        <thead><tr><th aria-label="Row numbers"/>{cols.map(({c,label,width})=><th key={c} className={selected?.c===c?'lit':''} style={{width}} scope="col">{label}</th>)}</tr></thead>
        <tbody>{rows.map(({r,cells,height})=><tr key={r} style={{height}}>
          <th scope="row" className={selected?.address.match(/\d+$/)?.[0]===String(r+1)?'lit':''}>{r+1}</th>
          {cells.map(cell=><td key={cell.address} colSpan={cell.colSpan} rowSpan={cell.rowSpan}
            tabIndex={selected===cell?0:-1} title={cell.value} data-address={cell.address}
            onFocus={()=>select(cell)} onClick={()=>select(cell)}
            className={(selected===cell?'chosen ':'')+(cell.number?'numeric ':'')+(r===0 && cell.value && !cell.number ? 'column-title':'')}
            style={cell.fill?{backgroundColor:cell.fill,color:ink(cell.fill)}:undefined}>{cell.value}</td>)}
        </tr>)}</tbody>
      </table>
    </div>
    <div className="work-bottom">
      <div className="work-tabs">{tabs.map((tab,i)=><button key={tab} aria-pressed={sheetIndex===i} onClick={()=>change(i)}>{tab}</button>)}</div>
      <div className="work-controls">
        {count>pageSize && <><button aria-label="Previous rows" disabled={!offset} onClick={()=>change(sheetIndex,offset-pageSize)}><ChevronLeft size={16}/></button>
          {offset+1}–{Math.min(offset+pageSize,count)} of {count}
          <button aria-label="Next rows" disabled={offset+pageSize>=count} onClick={()=>change(sheetIndex,offset+pageSize)}><ChevronRight size={16}/></button></>}
        <button aria-label="Zoom out" disabled={zoom<=50} onClick={()=>setZoom(zoom-10)}><Minus size={15}/></button>
        <button aria-label="Reset zoom" onClick={()=>setZoom(100)}>{zoom}%</button>
        <button aria-label="Zoom in" disabled={zoom>=180} onClick={()=>setZoom(zoom+10)}><Plus size={15}/></button>
      </div>
    </div>
    <p className="work-note">{limited && 'Showing the first 64 columns. '}Select a cell to inspect its value or formula. Open the original in Excel for charts, full formatting and recalculation.</p>
  </div>
}
