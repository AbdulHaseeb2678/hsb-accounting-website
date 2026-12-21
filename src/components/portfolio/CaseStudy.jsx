import { ArrowUpRight } from 'lucide-react'
import Preview from './Preview'

export default function CaseStudy({ item, privateView }) {
  return <article className="case">
    <p className="eyebrow">{item.example && 'Illustrative example  /  '}{item.category}</p>
    <h1 className="headline">{item.title}</h1>
    <p className="lead">{item.summary}</p>
    <div className="tags">{item.tools.split(',').map(t => t.trim()).filter(Boolean).map((t,i) => <span key={i}>{t}</span>)}</div>
    <Preview item={item} privateView={privateView}/>
    <div className="grid md:grid-cols-2 gap-10 my-10">
      {[[item.approach,'Approach'],[item.outcome,'Outcome']].map(([text, name]) => text && <section key={name}>
        <h2 className="text-2xl font-bold mb-3">{name}</h2><p className="leading-7 text-slate-600 whitespace-pre-line">{text}</p>
      </section>)}
    </div>
    {!privateView && <a className="primary" href="/#contact">Discuss a similar project <ArrowUpRight size={17}/></a>}
  </article>
}
