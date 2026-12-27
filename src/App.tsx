import Header from './components/Header'
import Hero from './sections/Hero'
import Work from './sections/Work'
import Expertise from './sections/Expertise'
import About from './sections/About'
import Contact from './sections/Contact'
import ProjectPage from './pages/ProjectPage'
import { useReveal } from './hooks/useScrollEffects'
import { profile } from './data/profile'
import { projects } from './data/projects'
import { homeHref, projectSlug } from './utils/assets'
export default function App() {
  useReveal()
  const project = projects.find(p=>p.slug===projectSlug)
  return <><a className="skip-link" href="#main">Skip to content</a><Header isProject={!!projectSlug}/><main id="main">{project?<ProjectPage project={project}/>:projectSlug?<section className="container section"><h1>Project not found</h1><a className="button outline" href={homeHref('work')}>← All projects</a></section>:<><Hero/><Work/><Expertise/><About/><Contact/></>}</main><footer className="footer container"><span>© {new Date().getFullYear()} {profile.name}</span><a href={projectSlug?'#main':'#home'}>Back to top ↑</a></footer></>
}
