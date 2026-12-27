import { useState } from 'react'
import type { Project } from '../data/projects'
import { external, publicAsset } from '../utils/assets'
import { youtubeId } from '../utils/youtube'
export default function ProjectVideo({ project }: { project: Project }) {
  const [active,setActive] = useState(false)
  const id = youtubeId(project.youtube)
  return <section className="case-section" id="walkthrough" data-reveal>
    <div className="case-section-head"><h2>Development walkthrough</h2><p>See the project in action and understand how it was built.</p></div>
    {id ? <div className="video-shell">
      {active ? <iframe title={project.name+' development walkthrough'} src={'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1'} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/> : <button className="video-play" onClick={()=>setActive(true)}><span className="play-symbol" aria-hidden="true">▶</span><strong>Play development video</strong><small>Load video from YouTube</small></button>}
      <a className="video-external" href={'https://www.youtube.com/watch?v='+id} {...external}>Watch on YouTube ↗</a>
    </div> : project.video ? <video className="case-video" controls playsInline preload="metadata" src={publicAsset(project.video)} poster={project.videoPoster?publicAsset(project.videoPoster):undefined}>{project.captions&&<track kind="captions" src={publicAsset(project.captions)} srcLang="en" label="English"/>}</video> : <div className="media-empty"><span className="media-empty-icon" aria-hidden="true">▶</span><div><strong>Video not available yet</strong><p>{project.repository?'Explore the repository for current development details.':'A walkthrough can be added when it is available.'}</p></div></div>}
  </section>
}
