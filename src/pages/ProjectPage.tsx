import type { Project } from '../data/projects'
import { projects } from '../data/projects'
import { external, homeHref, projectHref, publicAsset } from '../utils/assets'
import ProjectArt from '../components/ProjectArt'
import ProjectVideo from '../components/ProjectVideo'
export default function ProjectPage({project}: {project: Project}) {
  const next = projects[(projects.findIndex(p=>p.id===project.id)+1)%projects.length]
  return <div className="case-page container">
    <nav aria-label="Breadcrumb" className="breadcrumb"><a href={homeHref()}>Home</a><span aria-hidden="true">/</span><a href={homeHref('work')}>Projects</a><span aria-hidden="true">/</span><span aria-current="page">{project.name}</span></nav>
    <section className="case-hero">
      <div className="case-intro"><p className="eyebrow"><i/> {project.category} <span>·</span> {project.status}</p>
        <h1>{project.name}<span className="accent">.</span></h1><p className="case-lead">{project.summary}</p>
        <div className="actions">{project.repository&&<a className="button primary" href={project.repository} {...external}>View GitHub repository ↗</a>}{project.demo&&<a className="button outline" href={project.demo} {...external}>Live demo ↗</a>}<a className="button outline" href="#walkthrough">Walkthrough ↓</a></div>
      </div>
      <div className="case-cover"><ProjectArt project={project}/>{project.image&&<span className="case-cover-caption">{project.imageLabel || "Project screenshot"}</span>}</div>
    </section>
    <div className="case-facts"><div><span>My role</span><strong>{project.role}</strong></div><div><span>Platform</span><strong>{project.platform}</strong></div><div><span>Project status</span><strong>{project.status}</strong></div></div>
    <section className="case-section case-overview" data-reveal>
      <div><h2>Project overview</h2><p>{project.overview}</p><h3>My contribution</h3><p>{project.contribution}</p></div>
      <aside className="case-stack"><h3>Technology stack</h3><div className="tags">{project.technologies.map(t=><span key={t}>{t}</span>)}</div>{project.repository&&<a href={project.repository} {...external} className="case-repo">Source repository <span>↗</span></a>}{project.documentation?.map(d=><a key={d.url} href={d.url} {...external} className="case-repo">{d.label}<span>↗</span></a>)}</aside>
    </section>
    <section className="case-section" data-reveal><div className="case-section-head"><h2>Key features</h2></div><div className="case-feature-grid">{project.features.map(f=><article key={f.title} className="case-feature"><h3>{f.title}</h3><p>{f.description}</p></article>)}</div></section>
    <ProjectVideo project={project}/>
    <section className="case-section" data-reveal><div className="case-section-head"><h2>Project gallery</h2>{!!project.gallery?.length&&<p>Open an image to see it in full resolution.</p>}</div>
      {project.gallery?.length?<div className="gallery-grid">{project.gallery.map(image=><figure key={image.src}><a href={publicAsset(image.src)} {...external} aria-label={'Open full-size image: '+image.alt}><img src={publicAsset(image.src)} alt={image.alt} loading="lazy" width="960" height="540"/></a><figcaption>{image.caption}</figcaption></figure>)}</div>:<div className="media-empty"><span className="media-empty-icon" aria-hidden="true">▧</span><div><strong>Screenshots not available yet</strong><p>Visit the project repository for the latest materials where available.</p></div></div>}
    </section>
    <section className="case-section" data-reveal><div className="case-section-head"><h2>Development process</h2></div><div className="process-grid">{project.development.map((step,i)=><article key={step.title}><div className="process-number">{i+1}</div><h3>{step.title}</h3><p>{step.description}</p></article>)}</div></section>
    <nav className="case-next" aria-label="More projects"><a className="button outline" href={homeHref('work')}>← All projects</a><a href={projectHref(next.slug)} className="next-link"><span>Next project</span><strong>{next.name} ↗</strong></a></nav>
  </div>
}
