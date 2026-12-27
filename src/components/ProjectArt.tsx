import type { Project } from '../data/projects'
import { publicAsset } from '../utils/assets'
const marks:Record<string,string>={hari:'හ',network:'N',ceylon:'C',classora:'cl.',exit:'E',c:'{ }'}
export default function ProjectArt({project}:{project:Project}) {
  if(project.image)return <div className="project-art"><img src={publicAsset(project.image)} alt={project.imageAlt || project.name+' screenshot'} loading="lazy"/></div>
  return <div className={'project-art art-'+project.id} aria-hidden="true">
    <div className="art-grid"/>
    <div className="art-shape art-shape-a"/><div className="art-shape art-shape-b"/><div className="art-shape art-shape-c"/>
    <div className="art-mark">{marks[project.id]||project.name.slice(0,1)}</div>
    <span className="art-note">Project artwork</span>
  </div>
}
