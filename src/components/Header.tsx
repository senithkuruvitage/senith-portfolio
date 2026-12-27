import { useState } from 'react'
import { profile } from '../data/profile'
import { homeHref, publicAsset } from '../utils/assets'
import { useScrollEffects } from '../hooks/useScrollEffects'
import ThemePicker from './ThemePicker'
const links = [['home','Home'],['work','Projects'],['expertise','Skills'],['about','About'],['contact','Contact']]
export default function Header({isProject}: {isProject:boolean}) {
  const active=useScrollEffects()
  const [open,setOpen]=useState(false)
  return <header className="header"><div className="nav-shell">
    <a className="brand" href={homeHref()} onClick={()=>setOpen(false)} aria-label={profile.name+' home'}><span className="brand-monogram">SK<span>.</span></span><span>Senith<span className="brand-period">.</span></span></a>
    <nav className={'nav '+(open?'nav-open':'')} aria-label="Main navigation" id="main-nav">{links.map(([id,label])=><a key={id} href={homeHref(id)} aria-current={(isProject?id==='work':active===id)?'location':undefined} onClick={()=>setOpen(false)}>{label}</a>)}</nav>
    <div className="nav-actions"><ThemePicker/>{profile.cv?<a className="button compact outline nav-contact" href={publicAsset(profile.cv)} download>Résumé ↓</a>:<a className="button compact primary nav-contact" href={homeHref("contact")}>Let's talk <span>↗</span></a>}<button className="icon-button menu-toggle" aria-expanded={open} aria-controls="main-nav" aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(v=>!v)}>{open?'×':'☰'}</button></div>
  </div><div className="scroll-progress"/></header>
}
