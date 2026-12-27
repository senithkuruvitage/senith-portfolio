import { useEffect, useRef } from 'react'
import type { Project } from '../data/projects'
import { external, publicAsset } from '../utils/assets'
import ProjectArt from './ProjectArt'
export default function ProjectDialog({project,onClose}:{project:Project;onClose:()=>void}) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const d=ref.current;const previous=document.activeElement as HTMLElement|null;const old=document.body.style.overflow
    if(d&&!d.open)d.showModal()
    document.body.style.overflow='hidden'
    return ()=>{d?.close();document.body.style.overflow=old;previous?.focus()}
  },[])
  return <dialog className="dialog" ref={ref} aria-labelledby="dialog-title" onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
    <div className="dialog-inner"><button className="icon-button dialog-close" aria-label="Close project details" onClick={onClose}>×</button><ProjectArt project={project}/>
      <div className="dialog-copy"><p className="eyebrow">{project.category} · {project.status}</p><h2 id="dialog-title">{project.name}</h2><p>{project.summary}</p><h3>My contribution</h3><p>{project.contribution}</p><div className="tags">{project.technologies.map(t=><span key={t}>{t}</span>)}</div>
      {project.video&&<div className="project-video"><h3>Project walkthrough</h3><video controls playsInline preload="metadata" src={publicAsset(project.video)} poster={project.videoPoster?publicAsset(project.videoPoster):undefined}>{project.captions&&<track kind="captions" src={publicAsset(project.captions)} srcLang="en" label="English"/>}Your browser does not support video playback.</video></div>}
      <div className="actions">{project.repository&&<a className="button primary" href={project.repository} {...external}>Source code ↗</a>}{project.demo&&<a className="button outline" href={project.demo} {...external}>Live demo ↗</a>}</div></div>
    </div>
  </dialog>
}
