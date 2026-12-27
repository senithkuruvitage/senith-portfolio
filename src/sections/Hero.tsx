import ProfileCard from '../components/ProfileCard'
import { profile } from '../data/profile'
import { external,publicAsset } from '../utils/assets'
export default function Hero() {
  return <section id="home" className="hero container">
    <div className="hero-copy">
      <p className="eyebrow hero-eyebrow"><i/> {profile.education} · {profile.university}</p>
      <h1>Hi, I'm {profile.name.split(' ')[0]}<span className="accent">.</span><br/><span className="hero-accent">Designing</span> better<br/>digital experiences.</h1>
      <p className="hero-description">{profile.role} exploring the intersection of design, software engineering and interactive worlds.</p>
      <div className="actions"><a className="button primary" href="#work">Explore my work <span>↘</span></a><a className="button outline" href={profile.github} {...external}>GitHub <span>↗</span></a>{profile.cv&&<a className="button outline" href={publicAsset(profile.cv)} download>Résumé ↓</a>}</div>
      <div className="hero-bottom"><a className="scroll-link" href="#work"><span>↓</span> Scroll to explore</a><span className="hero-divider"/><span>Based in {profile.location}</span></div>
    </div>
    <ProfileCard/>
  </section>
}
