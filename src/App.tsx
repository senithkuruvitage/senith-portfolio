import Header from './components/Header'
import Hero from './sections/Hero'
import Work from './sections/Work'
import Expertise from './sections/Expertise'
import About from './sections/About'
import Contact from './sections/Contact'
import { useReveal } from './hooks/useScrollEffects'
import { profile } from './data/profile'
export default function App() {
  useReveal()
  return <><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main"><Hero/><Work/><Expertise/><About/><Contact/></main><footer className="footer container"><span>© {new Date().getFullYear()} {profile.name}</span><a href="#home">Back to top ↑</a></footer></>
}
