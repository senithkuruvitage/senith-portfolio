import { skills } from '../data/skills'
const descriptions=['Accessible interfaces and responsive web experiences.','Interactive worlds and cross-platform applications.','A practical foundation in software engineering.']
export default function Expertise(){
  return <section className="section container" id="expertise"><div className="section-heading" data-reveal><div><p className="eyebrow"><i/> Skills & technologies</p><h2>My technical toolkit<span className="accent">.</span></h2></div><p>Tools I work with and continue to develop through hands-on projects.</p></div><div className="skill-grid">{skills.map((s,index)=><article className="skill-card" data-reveal key={s.name}><div className="skill-icon" aria-hidden="true">{['✳︎','◈','⌘'][index]}</div><h3>{s.name}</h3><p>{descriptions[index]}</p><div className="tags">{s.items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div></section>
}
