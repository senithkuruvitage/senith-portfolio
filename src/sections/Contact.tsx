import {profile} from '../data/profile'
import {external} from '../utils/assets'
export default function Contact(){
  return <section className="section container" id="contact"><div className="contact-panel" data-reveal><div className="contact-grid"/><div><p className="eyebrow"><i/> Get in touch</p><h2>Let's build something<br/><em>meaningful.</em></h2><p>Open to conversations about internships, freelance projects and creative collaborations.</p></div><div className="actions">{profile.email&&<a className="button primary" href={'mailto:'+profile.email}>Email me ↗</a>}{profile.linkedin&&<a className="button outline" href={profile.linkedin} {...external}>LinkedIn ↗</a>}<a className={profile.email?'button outline':'button primary'} href={profile.github} {...external}>Connect on GitHub ↗</a></div></div></section>
}
