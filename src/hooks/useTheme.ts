import { useEffect, useLayoutEffect, useState } from 'react'
import { defaultTheme, palettes, type Theme } from '../data/themes'
const storageKey = 'senith-portfolio-theme-v2'
function initialTheme(): Theme {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (saved && ['light','dark','system'].includes(saved.mode) && palettes.some(p=>p.id===saved.palette)) return saved
  } catch { /* Storage may be unavailable */ }
  return defaultTheme
}
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(initialTheme)
  const [systemDark,setSystemDark] = useState(()=>matchMedia('(prefers-color-scheme: dark)').matches)
  useEffect(()=>{
    const query=matchMedia('(prefers-color-scheme: dark)')
    const change=(e:MediaQueryListEvent)=>setSystemDark(e.matches)
    query.addEventListener('change',change)
    return ()=>query.removeEventListener('change',change)
  },[])
  const resolvedMode=theme.mode==='system'?(systemDark?'dark':'light'):theme.mode
  useLayoutEffect(()=>{
    document.documentElement.dataset.mode=resolvedMode
    document.documentElement.dataset.palette=theme.palette
    const color=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',color)
    try {localStorage.setItem(storageKey,JSON.stringify(theme))} catch { /* Storage may be unavailable */ }
  },[theme,resolvedMode])
  return { theme, setTheme, resolvedMode }
}
