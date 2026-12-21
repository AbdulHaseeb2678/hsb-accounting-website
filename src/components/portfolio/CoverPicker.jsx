import { ImagePlus } from 'lucide-react'
import { formats, isImage, validateFile } from '../../../shared/config'
import Cover from './Cover'
import { useState } from 'react'

const types = Object.keys(formats).filter(ext => formats[ext] === 'Image').map(ext=>'.'+ext).join(',')
export default function CoverPicker({item, update, busy}) {
  const [error,setError] = useState('')
  const images = item.files.filter(isImage)
  async function choose(local) {
    if (!local || busy) return
    const message=validateFile(local)
    if(message || !isImage(local))return setError(message || 'Choose a PNG, JPEG, WebP, GIF or AVIF image.')
    try {
      const decoded = await createImageBitmap(local)
      decoded.close()
    } catch { return setError('This image cannot be opened. Try exporting a PNG or JPEG.') }
    setError('')
    update({cover:{id:crypto.randomUUID(),name:local.name,size:local.size,local},coverId:null})
  }
  return <div className="panel cover-picker">
    <h3 className="text-xl font-bold mb-2">Display image</h3>
    <p className="text-sm text-slate-600 mb-4">This is how the project will look in your portfolio. A separate cover stays out of the file gallery.</p>
    <div onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();choose(e.dataTransfer.files[0])}}>
      <Cover item={item} art={item.art ?? 0} privateView/>
    </div>
    <div className="swatches"><span className="text-sm font-semibold mr-auto">Background</span>
      {['Blue','Mint','Lavender'].map((color,i)=><button key={i} type="button" className={'art-'+i} aria-pressed={(item.art ?? 0)===i} aria-label={color+' background'} title={color} onClick={()=>update({art:i})}/>)}
    </div>
    <div className="actions">
      <label className="secondary"><ImagePlus size={17}/>{item.cover?'Replace image':'Upload display image'}
        <input type="file" className="sr-only" aria-label="Display image" accept={types} onChange={e=>{choose(e.target.files[0]);e.target.value=''}}/>
      </label>
      {item.cover && <button type="button" className="text-sm text-red-700" onClick={()=>{setError('');update({cover:null,coverId:null})}}>Remove</button>}
    </div>
    {images.length>0 && <label className="field mt-4">Or use a project image
      <select value={item.cover?'upload':item.coverId || ''} onChange={e=>{setError('');update({cover:null,coverId:e.target.value || null})}}>
        {item.cover && <option value="upload" disabled>Separate display image</option>}
        <option value="">First image automatically</option>
        {images.map(f=><option key={f.id} value={f.id}>{f.name}</option>)}
      </select>
    </label>}
    <p className="text-xs mt-3 text-slate-500">For best results, use a landscape image around 1600 × 1000 px. Published covers are public.</p>
    {error && <p role="alert" className="notice">{error}</p>}
  </div>
}
