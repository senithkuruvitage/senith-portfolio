import { useState } from 'react'
import { projects, type Project } from '../data/projects'
import ProjectArt from '../components/ProjectArt'
import ProjectDialog from '../components/ProjectDialog'
const categories=['All',...new Set(projects.map(p=>p.category))]
export default function Work() {
  const [filter,setFilter]=useState('All')
  const [search,setSearch]=useState('')
  const [selected,setSelected]=useState<Project|null>(null)
  const query=search.trim().toLowerCase()
  const shown=projects.filter(p=>(filter==='All'||p.category===filter)&&[p.name,p.summary,p.category,...p.technologies].join(' ').toLowerCase().includes(query))
  return <section className="section container" id="work">
    <div className="section-heading" data-reveal><div><p className="eyebrow"><i/> Portfolio</p><h2>Selected work<span className="accent">.</span></h2></div><p>Explore my software, interface design and interactive development projects.</p></div>
    <div className="work-toolbar"><div className="filters" aria-label="Filter projects">{categories.map(c=><button key={c} onClick={()=>setFilter(c)} aria-pressed={filter===c}>{c}</button>)}</div><label className="project-search"><input type="search" aria-label="Search projects" placeholder="Search projects…" value={search} onChange={e=>setSearch(e.target.value)}/></label><span aria-live="polite">{shown.length} project{shown.length===1?'':'s'}</span></div>
    <div className="project-grid" data-reveal>{shown.map(p=><article key={p.id} className="project-card"><button className="project-open" onClick={()=>setSelected(p)} aria-label={'View '+p.name+' project details'}><ProjectArt project={p}/><div className="project-info"><div className="project-meta"><span>{p.category}</span><span>{p.status}</span></div><div className="project-title"><h3>{p.name}</h3><span>↗</span></div><p>{p.summary}</p></div></button><div className="tags">{p.technologies.map(t=><span key={t}>{t}</span>)}</div></article>)}{shown.length===0&&<div className="empty-state"><p>No matching projects.</p><button className="button outline compact" onClick={()=>{setSearch('');setFilter('All')}}>Clear filters</button></div>}</div>
    {selected&&<ProjectDialog project={selected} onClose={()=>setSelected(null)}/>}
  </section>
}
