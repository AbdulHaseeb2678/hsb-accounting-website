import { useEffect, useState } from 'react'
import { ArrowUpRight, ArrowLeft, Search, FileSpreadsheet, Files, Image as Picture, Code2, Link, Check } from 'lucide-react'
import { api, fetchFile } from '../utils/api'
import { categories, formats, extension, isImage } from '../../shared/config'
import Report from '../components/portfolio/Report'
import { examples } from '../components/portfolio/examples'
import CaseStudy from '../components/portfolio/CaseStudy'

function Cover({ item, art }) {
  const [image, setImage] = useState('')
  const file = item.files.find(isImage)
  useEffect(() => {
    if (!file) return
    let url, live = true
    fetchFile(item, file).then(blob => {
      if (live) {
        url = URL.createObjectURL(blob)
        setImage(url)
      }
    }).catch(() => {})
    return () => { live = false; if (url) URL.revokeObjectURL(url) }
  }, [item, file])
  const kind = formats[extension(item.files[0].name)]
  const Icon = kind === 'Image' ? Picture : kind === 'HTML' ? Code2 : ['Workbook','Spreadsheet'].includes(kind) ? FileSpreadsheet : Files
  return <div className={'cover art-'+art}>
    {image ? <img src={image} alt="" onError={() => setImage('')}/> :
      item.example ? <Report type={art}/> :
      <div className="cover-type"><Icon size={48} strokeWidth={1.3}/><strong>{item.category}</strong><span>{kind} · HSB Accounting & Advisory</span></div>}
    <span className="kind"><Icon size={14}/>{kind}</span>
  </div>
}

function Gallery({ projects, error }) {
  const [filter,setFilter] = useState('All work')
  const [query,setQuery] = useState('')
  const items = projects?.length ? projects : examples
  const filtered = items.filter(p => (filter === 'All work' || p.category === filter) &&
    [p.title,p.summary,p.tools,p.category,...p.files.map(f => f.name)].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a,b) => Number(!!b.featured)-Number(!!a.featured))
  return <>
    <div className="portfolio-intro"><div className="wrap">
      <div><p className="eyebrow">Portfolio</p><h1 className="headline">Selected work<span>.</span></h1>
        <p className="lead">Explore my approach to bookkeeping, cash flow and financial reporting. Open a project to see the files behind the numbers.</p></div>
      <div className="byline"><img src="/profile.webp" width="68" height="68" alt=""/><div><strong>Abdul Haseeb</strong><small>HSB Accounting & Advisory</small></div></div>
    </div></div>
    <div className="wrap pb-24">
      {error && <p role="alert" className="notice">{error} <button className="underline" onClick={() => location.reload()}>Retry</button></p>}
      <div className="collection-bar">
        <div className="filters">{['All work',...categories.filter(c => items.some(p => p.category === c))].map(c => <button key={c} aria-pressed={filter===c} onClick={() => setFilter(c)}>{c}</button>)}</div>
        <label className="search"><Search size={18}/><input type="search" aria-label="Search projects" placeholder="Search projects" value={query} onChange={e => setQuery(e.target.value)}/></label>
      </div>
      {!projects ? <p role="status" className="py-20">Loading projects…</p> :
        <><div className="section-caption"><h2>{projects.length ? 'Projects' : 'Illustrative examples'}</h2><span>{String(filtered.length).padStart(2,'0')}</span></div>
          <div className="project-grid">{filtered.map((item,i) => <a className={'project ' + (item.featured ? 'featured' : '')} key={item.id} href={'/portfolio/'+item.id}>
            <Cover item={item} art={item.art ?? i%3}/>
            <div className="project-copy"><p className="eyebrow">{item.featured && 'Featured  /  '}{item.category}</p>
              <h2>{item.title}<ArrowUpRight size={24}/></h2><p>{item.summary}</p>
              <div className="tags">{item.tools.split(',').map(t=>t.trim()).filter(Boolean).slice(0,3).map((t,i)=><span key={i}>{t}</span>)}</div>
            </div>
          </a>)}</div>
          {!filtered.length && <div className="py-20 text-center"><p>No projects found.</p><button className="secondary mt-4" onClick={() => {setFilter('All work');setQuery('')}}>Clear filters</button></div>}
        </>}
      <div className="cta"><h2>What would you like to learn from your numbers?</h2><a className="primary" href="/#contact">Book a free consultation <ArrowUpRight size={18}/></a></div>
    </div>
  </>
}

export default function Portfolio({ projectId }) {
  const [projects,setProjects] = useState(null)
  const [error,setError] = useState('')
  const [copied,setCopied] = useState(false)
  useEffect(() => {
    api('public', {}, true).then(setProjects).catch(() => {setProjects([]);setError('Could not load published work.')})
  }, [])
  const item = (projects?.length ? projects : examples).find(p => p.id === projectId)
  useEffect(() => { if (item) document.title = item.title+' | HSB Portfolio' }, [item])
  if (!projectId) return <Gallery projects={projects} error={error}/>
  return <div className="wrap pb-24">
    <div className="flex justify-between items-center my-9 text-sm font-bold">
      <a href="/portfolio" className="inline-flex gap-2 items-center"><ArrowLeft size={17}/> All projects</a>
      {item && <button className="inline-flex gap-2 items-center" onClick={async () => {
        try { await navigator.clipboard.writeText(location.href); setCopied(true) }
        catch { window.prompt('Copy this project link',location.href) }
      }}>{copied?<Check size={16}/>:<Link size={16}/>}{copied?'Copied':'Copy link'}</button>}
    </div>
    {!projects ? <p>Loading…</p> : item ? <CaseStudy item={item}/> : <p className="py-20">{error || 'This project is unavailable.'}</p>}
  </div>
}
