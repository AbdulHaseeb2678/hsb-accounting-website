import { ownerEmail } from '../../../shared/config'
export default function Footer() {
  return <footer className="bg-slate-950 text-slate-300 text-sm">
    <div className="wrap py-14 grid gap-9 sm:grid-cols-3">
      <div><p className="font-bold text-white text-lg mb-3">HSB Accounting & Advisory</p><a href={'mailto:' + ownerEmail}>{ownerEmail}</a>
        <p className="mt-5 text-slate-400">© {new Date().getFullYear()} HSB Accounting & Advisory</p></div>
      <div className="grid gap-3"><a href="/#services">Services</a><a href="/portfolio">Portfolio</a><a href="/#contact">Book a consultation</a><a href="/dashboard">Client portal</a></div>
      <div className="grid gap-3 content-start"><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a><a href="/cookies">Cookie Policy</a></div>
    </div>
  </footer>
}
