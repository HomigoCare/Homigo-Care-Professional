import { FormEvent, useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { supabase } from './supabase'
import { text, T } from './text'

function Home({ t }: { t: T }) {
  return <>
    <section className="hero">
      <div>
        <h1>{t.hero}</h1><p>{t.sub}</p>
        <Link className="btn" to="/contact">{t.join}</Link>
      </div>
      <div className="mark"><img src="/logo.jpg" alt="HOMIGO CARE: hands holding a heart under a roof" width="640" height="640" /></div>
    </section>
    <section><h2>{t.how}</h2><ol className="path">{t.steps.map(s => <li key={s}>{s}</li>)}</ol><p className="note">{t.soon}</p></section>
    <section className="band"><h2>{t.plan}</h2><ul className="services">{t.services.map(s => <li key={s}>{s}<small>{t.planned}</small></li>)}</ul></section>
  </>
}

function Contact({ t }: { t: T }) {
  const [state, setState] = useState<'idle' | 'busy' | 'fail' | 'setup'>('idle')
  const [ref, setRef] = useState('')
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    if (f.get('website')) return // spam trap
    if (!supabase) return setState('setup')
    setState('busy')
    const reference = 'HC-' + crypto.randomUUID().slice(0, 8).toUpperCase()
    const { error } = await supabase.from('enquiries').insert({
      reference, consent: true, kind: String(f.get('kind')),
      name: String(f.get('name')).trim(), contact: String(f.get('contact')).trim(), message: String(f.get('message')).trim()
    })
    if (error) return setState('fail')
    setRef(reference); setState('idle')
  }
  if (ref) return <section className="narrow" role="status"><h1>{t.done}</h1><p className="ref" dir="ltr">{ref}</p></section>
  return <section className="narrow"><h1>{t.contact}</h1>
    <form onSubmit={send}>
      <label>{t.name}<input name="name" required minLength={2} maxLength={100} autoComplete="name" /></label>
      <label>{t.reach}<input name="contact" required minLength={5} maxLength={150} /></label>
      <label>{t.kind}<select name="kind">{Object.entries(t.kinds).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      <label>{t.msg}<textarea name="message" rows={4} maxLength={2000} /></label>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="check"><input type="checkbox" required />{t.ok}</label>
      <button className="btn" disabled={state === 'busy'}>{state === 'busy' ? '…' : t.send}</button>
      {(state === 'fail' || state === 'setup') && <p className="error" role="alert">{t[state]}</p>}
    </form></section>
}

const Page = ({ title, body, note }: { title: string; body: string; note?: string }) =>
  <section className="narrow"><h1>{title}</h1><p>{body}</p>{note && <p className="note">{note}</p>}</section>

export default function App() {
  const [lang, setLang] = useState<'en' | 'ur'>(() => { try { return localStorage.getItem('lang') === 'ur' ? 'ur' : 'en' } catch { return 'en' } })
  const t = text[lang], { pathname } = useLocation()
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr'
    try { localStorage.setItem('lang', lang) } catch { /* private mode */ }
  }, [lang])
  useEffect(() => scrollTo(0, 0), [pathname])
  return <>
    <header>
      <Link to="/" className="brand" dir="ltr"><img src="/logo.jpg" alt="" /><b>HOMIGO <span>CARE</span></b></Link>
      <nav><NavLink to="/">{t.home}</NavLink><NavLink to="/about">{t.about}</NavLink><NavLink to="/contact">{t.contact}</NavLink>
        <button onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}>{lang === 'en' ? 'اردو' : 'English'}</button></nav>
    </header>
    <main key={pathname}>
      <Routes>
        <Route path="/about" element={<Page title={t.tag} body={t.aboutText} />} />
        <Route path="/contact" element={<Contact t={t} />} />
        <Route path="/privacy" element={<Page title={t.privacy} body={t.privacyText} note={t.draft} />} />
        <Route path="/terms" element={<Page title={t.terms} body={t.termsText} note={t.draft} />} />
        <Route path="*" element={<Home t={t} />} />
      </Routes>
    </main>
    <footer><p>{t.tag}</p><p>{t.emergency}</p><Link to="/privacy">{t.privacy}</Link><Link to="/terms">{t.terms}</Link></footer>
  </>
}
