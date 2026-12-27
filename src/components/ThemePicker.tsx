import {useEffect,useRef,useState} from 'react'
import {palettes,type Mode} from '../data/themes'
import {useTheme} from '../hooks/useTheme'
export default function ThemePicker(){
  const {theme,setTheme,resolvedMode}=useTheme()
  const [open,setOpen]=useState(false)
  const ref=useRef<HTMLDivElement>(null)
  const button=useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    if(!open)return
    const close=(e:PointerEvent)=>{if(!ref.current?.contains(e.target as Node))setOpen(false)}
    const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);button.current?.focus()}}
    document.addEventListener('pointerdown',close)
    document.addEventListener('keydown',key)
    return ()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',key)}
  },[open])
  return <div className="theme-picker" ref={ref}>
    <button ref={button} className="theme-trigger" aria-label="Customize website theme" aria-expanded={open} aria-controls="theme-options" onClick={()=>setOpen(v=>!v)}><span className="theme-indicator"/><span className="theme-label">Theme</span><span aria-hidden="true">⌄</span></button>
    {open&&<div id="theme-options" className="theme-popover"><div className="theme-heading"><h3>Appearance</h3><button className="plain-button" aria-label="Close theme settings" onClick={()=>{setOpen(false);button.current?.focus()}}>×</button></div>
      <p className="theme-caption">Display mode</p><div className="mode-options">{(['light','dark','system'] as Mode[]).map(mode=><button key={mode} type="button" aria-pressed={theme.mode===mode} onClick={()=>setTheme(t=>({...t,mode}))}>{mode==='light'?'☀':mode==='dark'?'☾':'◐'} {mode[0].toUpperCase()+mode.slice(1)}</button>)}</div>
      <p className="theme-caption">Color palette</p><div className="palette-options">{palettes.map(p=><button key={p.id} type="button" aria-pressed={theme.palette===p.id} onClick={()=>setTheme(t=>({...t,palette:p.id}))}><span className="swatch" style={{background:p.color}}/>{p.label}<span className="palette-check">{theme.palette===p.id?'✓':''}</span></button>)}</div><p className="theme-note">Saved on this device · {resolvedMode} mode</p></div>}
    </div>
}
