import { useEffect, useState } from 'react'
export const sectionIds = ['home', 'work', 'expertise', 'about', 'contact'] as const
export function useScrollEffects() {
  const [active, setActive] = useState<string>('home')
  useEffect(() => {
    let frame = 0
    const root = document.documentElement
    const update = () => {
      frame = 0
      const max = root.scrollHeight - innerHeight
      root.style.setProperty('--progress', max > 0 ? (scrollY / max * 100) + '%' : '0%')
      const line = innerHeight * .36
      let current: string = 'home'
      for (const id of sectionIds) {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line) current = id
      }
      if (max > 0 && scrollY >= max - 8) current = 'contact'
      setActive(current)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    return () => { cancelAnimationFrame(frame); removeEventListener('scroll', schedule); removeEventListener('resize', schedule) }
  }, [])
  return active
}
export function useReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target) } })
    }, { threshold: .08, rootMargin: '0px 0px -25px' })
    document.querySelectorAll('[data-reveal]').forEach(el => { el.classList.add('will-reveal'); observer.observe(el) })
    return () => { observer.disconnect(); document.querySelectorAll('.will-reveal').forEach(el => el.classList.remove('will-reveal')) }
  }, [])
}
