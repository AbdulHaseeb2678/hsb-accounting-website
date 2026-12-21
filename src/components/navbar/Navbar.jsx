import { useState } from 'react'
import { ArrowUpRight, Menu, X, LogOut } from 'lucide-react'

export default function Navbar({ user, page, login, logout }) {
  const [open, setOpen] = useState(false)
  const links = [['Services','/#services'],['Portfolio','/portfolio'],['About','/#about'],['Why Us','/#why-us'],['FAQ','/#faq']]
  return <header className="site-header">
    <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
    <nav className="wrap nav" aria-label="Main" onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
      <a href="/" className="brand"><img src="/logo.webp" width="66" height="66" alt=""/>
        <span>HSB<small>Accounting & Advisory</small></span></a>
      <button type="button" className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X/> : <Menu/>}</button>
      <div className={'nav-links ' + (open ? 'open' : '')} onClick={() => setOpen(false)}>
        {links.map(([label, href]) => <a key={href} aria-current={href === '/' + page ? 'page' : undefined} href={href}>{label}</a>)}
        <div className="nav-actions">
          {user ? <><a href="/dashboard">Dashboard</a><button onClick={logout} aria-label="Sign out" title="Sign out"><LogOut size={18}/></button></> :
            <button onClick={login}>Sign in</button>}
          <a className="primary" href="/#contact">Book a call <ArrowUpRight size={17}/></a>
        </div>
      </div>
    </nav>
  </header>
}
