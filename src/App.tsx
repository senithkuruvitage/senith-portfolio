import { useEffect, useRef, useState } from 'react'
import type { Project } from './portfolio'
import { profile, projects, skills, publicAsset } from './portfolio'
import AvatarStage from './AvatarStage'
import './portfolio.css'

const categories = ['All', 'Web', 'Networking', 'Games', 'Learning'] as const
const links = ['Work', 'Expertise', 'About', 'Contact']
const external = { target: '_blank', rel: 'noopener noreferrer' }
function Arrow() { return <span aria-hidden="true">↗</span> }

function ProjectArt({ project }: { project: Project }) {
  if (project.image) return <img className="project-image" src={publicAsset(project.image)} alt={project.name + ' project screenshot'} loading="lazy" />
  return <div className={'project-art art-'+project.id} aria-hidden="true">
    <div className="art-grid" />
    <div className="art-shape"><i/><i/><i/></div>
    <span>{project.category === 'Games' ? '◆' : project.category === 'Networking' ? '⌘' : project.category === 'Learning' ? '{ }' : '▱'}</span>
  </div>
}
function ProjectDialog({ project, close }: { project: Project; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return <dialog ref={ref} className="project-dialog" aria-labelledby="project-dialog-title" onCancel={close} onClick={e => { if(e.target === e.currentTarget) close() }}>
    <div className="dialog-inner">
      <button className="close-btn" onClick={close} aria-label="Close project details">×</button>
      <ProjectArt project={project}/>
      <div className="dialog-copy">
        <p className="kicker">{project.category} · {project.status}</p><h2 id="project-dialog-title">{project.name}</h2><p>{project.summary}</p>
        <h3>My contribution</h3><p>{project.contribution}</p>
        <div className="tags">{project.technologies.map(t => <span key={t}>{t}</span>)}</div>
        <div className="actions">{project.repository && <a className="button primary" href={project.repository} {...external}>Source code <Arrow/></a>}{project.demo && <a className="button secondary" href={project.demo} {...external}>Live demo <Arrow/></a>}</div>
      </div>
    </div>
  </dialog>
}
export default function App() {
  const [filter, setFilter] = useState<typeof categories[number]>('All')
  const [active, setActive] = useState<Project|null>(null)
  const [menu, setMenu] = useState(false)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    function scroll() { const available = document.documentElement.scrollHeight - window.innerHeight; setProgress(available > 0 ? Math.min(100, window.scrollY/available*100) : 0) }
    scroll(); window.addEventListener('scroll', scroll, {passive:true}); window.addEventListener('resize',scroll)
    return () => { window.removeEventListener('scroll',scroll); window.removeEventListener('resize',scroll) }
  }, [])
  const shown = projects.filter(p => filter === 'All' || p.category === filter)
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header">
      <div className="header-inner">
        <a className="brand" href="#home"><span className="brand-mark">S<span>K</span></span><span>{profile.name}<small>UI/UX · Frontend</small></span></a>
        <nav className={menu ? 'nav open' : 'nav'} aria-label="Main navigation">{links.map(link => <a key={link} href={'#'+link.toLowerCase()} onClick={()=>setMenu(false)}>{link}</a>)}</nav>
        <div className="nav-actions">{profile.cv && <a className="text-link" href={publicAsset(profile.cv)} download>CV ↓</a>}<a href="#contact" className="button small secondary">Let's connect <Arrow/></a><button className="menu-btn" aria-expanded={menu} aria-label="Toggle navigation" onClick={()=>setMenu(v=>!v)}>{menu ? '×' : '☰'}</button></div>
      </div>
      <div className="scroll-progress" style={{width:progress+'%'}}/>
    </header>
    <main id="main">
      <section id="home" className="hero wrap">
        <div className="hero-content">
          <p className="location"><span/> {profile.location} · {profile.university}</p>
          <h1>Design.<br/>Develop.<br/><span>Experience.</span></h1>
          <div className="identity"><span className="identity-line"/> <div><strong>{profile.name}</strong><p>{profile.role}</p><p>UI/UX Designer &amp; Frontend Developer</p></div></div>
          <p className="lead">{profile.bio}</p>
          <div className="actions"><a className="button primary" href="#work">Explore my work <Arrow/></a><a className="button secondary" href="#about">About me</a></div>
        </div>
        <div className="hero-stage"><AvatarStage/><div className="stage-foot"><span>UI/UX · Frontend · Mobile · Games</span><a href={profile.github} {...external}>GitHub <Arrow/></a></div></div>
      </section>
      <section className="work wrap" id="work">
        <div className="section-head"><div><p className="kicker">Selected work</p><h2>Ideas made tangible.</h2></div><p>Selected projects with clear roles, technologies and development status.</p></div>
        <div className="filters" aria-label="Filter projects">{categories.map(c=><button key={c} aria-pressed={filter===c} onClick={()=>setFilter(c)}>{c}</button>)}</div>
        <div className="projects">{shown.map(p=><article className="project-card" key={p.id}><button className="project-open" onClick={()=>setActive(p)} aria-label={'View details for '+p.name}><ProjectArt project={p}/><div className="project-copy"><div className="project-meta">{p.category}<span>{p.status}</span></div><h3>{p.name} <Arrow/></h3><p>{p.summary}</p></div></button><div className="tags">{p.technologies.map(t=><span key={t}>{t}</span>)}</div></article>)}</div>
      </section>
      <section id="expertise" className="expertise wrap">
        <div className="section-head"><div><p className="kicker">Technical toolkit</p><h2>What I work with.</h2></div><p>My growing skills in design, development and computer science.</p></div>
        <div className="skills-grid">{skills.map(s=><article key={s.name}><h3>{s.name}</h3><ul>{s.items.map(t=><li key={t}>{t}</li>)}</ul></article>)}</div>
      </section>
      <section id="about" className="about wrap"><div><p className="kicker">About me</p><h2>Curiosity is where<br/>the work starts.</h2></div><div><p className="lead">{profile.headline}</p><p>{profile.bio} As a computer science student at {profile.university}, I am building a strong foundation through hands-on projects, learning and collaboration.</p><div className="actions"><a href={profile.github} {...external} className="button secondary">GitHub profile <Arrow/></a>{profile.cv && <a className="button primary" href={publicAsset(profile.cv)} download>Download CV ↓</a>}</div></div></section>
      <section id="contact" className="contact wrap"><p className="kicker">Contact</p><h2>Let's create<br/><span>something meaningful.</span></h2><p>Open to conversations about internships, freelance work and collaborations.</p><div className="actions">{profile.email && <a className="button primary" href={'mailto:'+profile.email}>Email me <Arrow/></a>}{profile.linkedin && <a className="button secondary" href={profile.linkedin} {...external}>LinkedIn <Arrow/></a>}<a className="button secondary" href={profile.github} {...external}>Connect on GitHub <Arrow/></a></div></section>
    </main>
    <footer className="wrap footer"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#home">Back to top ↑</a></footer>
    {active && <ProjectDialog project={active} close={()=>setActive(null)}/>}
  </>
}
