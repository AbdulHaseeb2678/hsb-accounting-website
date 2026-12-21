import { lazy, Suspense, useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from './utils/firebase'
import { googleReturn } from './utils/googleSignIn'
import Home from './pages/Home'
import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer'
import WhatsAppButton from './components/common/WhatsAppButton'
import AuthModal from './components/common/AuthModal'
import Legal from './pages/Legal'

const Portfolio = lazy(() => import('./pages/Portfolio'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const scrollToSection = section => { location.hash = section }

export default function App() {
  const [user, setUser] = useState(undefined)
  const [login, setLogin] = useState(false)
  const [, page = '', project] = location.pathname.split('/')
  const dashboard = page === 'dashboard'
  const portfolio = page === 'portfolio'
  const legal = ['privacy','terms','cookies'].includes(page)

  useEffect(() => {
    let active = true
    const unsubscribe = onAuthStateChanged(auth, setUser)
    googleReturn.then(result => {
      if (!active || !result) return
      if (result.error) setLogin(result.error)
      else if (!dashboard) location.replace('/dashboard')
    })
    return () => { active = false; unsubscribe() }
  }, [dashboard])
  useEffect(() => {
    const title = { portfolio:'Portfolio', dashboard:'Client portal', privacy:'Privacy Policy', terms:'Terms of Service', cookies:'Cookie Policy' }[page]
    if (title) document.title = title + ' | HSB Accounting & Advisory'
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [page])

  const logout = async () => {
    await signOut(auth)
    location.assign('/')
  }
  return <>
    <Navbar user={user} page={page} login={() => setLogin(true)} logout={logout}/>
    <main id="main">
      <Suspense fallback={<div className="wrap py-24" role="status">Loading…</div>}>
        {portfolio ? <Portfolio projectId={project}/> : dashboard ?
          user === undefined ? <p className="wrap py-24">Checking your account…</p> : user ?
            <Dashboard key={user.uid} user={user} logout={logout}/> :
            <section className="wrap py-32 text-center"><h1 className="headline">Client portal</h1>
              <button className="primary mt-6" onClick={() => setLogin(true)}>Sign in to continue</button></section>
          : legal ? <Legal page={page}/> : <Home scrollToSection={scrollToSection} profilePhotoPath="/profile.webp"/>}
      </Suspense>
    </main>
    {!dashboard && <Footer/>}
    {!page && <WhatsAppButton/>}
    {login && <AuthModal isOpen initialError={typeof login==='string' ? login : ''} onClose={() => setLogin(false)} onSuccess={() => location.assign('/dashboard')}/>}
  </>
}
