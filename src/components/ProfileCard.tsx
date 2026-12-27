import {profile} from '../data/profile'
import {external,publicAsset} from '../utils/assets'
export default function ProfileCard(){
  return <aside className="profile-card">
    <div className="profile-art">
      <div className="profile-grid"/><div className="profile-halo"/><div className="profile-orbit orbit-one"/><div className="profile-orbit orbit-two"/>
      {profile.portrait?<img src={publicAsset(profile.portrait)} alt={profile.name} className="profile-photo"/>:<div className="profile-monogram" aria-hidden="true">SK<span>.</span></div>}
      <span className="profile-location"><i/>{profile.location}</span>
    </div>
    <div className="profile-info"><div><h2>{profile.name}</h2><p>{profile.education} · {profile.university}</p></div><a href={profile.github} {...external} className="profile-link" aria-label="Open Senith's GitHub profile">↗</a></div>
    <div className="profile-specialties"><span><i/> UI/UX design</span><span><i/> Frontend development</span><span><i/> Interactive development</span></div>
  </aside>
}
