import { ArrowUpRight, ArrowRight } from 'lucide-react'
import Report from '../portfolio/Report'
export default function HeroSection() {
  return <section id="hero" className="home-hero">
    <div className="wrap hero-inner">
      <div>
        <p className="eyebrow"><i className="dot"/> Available for new clients</p>
        <h1 className="headline">Focus on growth.<br/><span>We’ll handle<br/>the numbers.</span></h1>
        <p className="lead">Bookkeeping, reporting and practical advice for growing businesses. Work directly with Abdul Haseeb to understand where your money goes and plan what comes next.</p>
        <div className="actions"><a className="primary" href="#contact">Book a free call <ArrowUpRight size={18}/></a><a className="secondary" href="/portfolio">View portfolio <ArrowRight size={18}/></a></div>
      </div>
      <a href="/portfolio" className="hero-figure" aria-label="Explore the portfolio">
        <Report/><div><span>Financial reporting</span><span>Explore work <ArrowUpRight size={16}/></span></div>
      </a>
    </div>
  </section>
}
