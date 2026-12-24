import { createElement, useEffect, useState } from 'react'
import { profile, publicAsset } from './portfolio'

export default function AvatarStage() {
  const [modelReady, setModelReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [motion, setMotion] = useState(false)
  useEffect(() => {
    if (!profile.model) return
    let active = true
    import('@google/model-viewer').then(() => { if (active) setModelReady(true) }).catch(() => { if (active) setFailed(true) })
    return () => { active = false }
  }, [])
  return <div className="avatar-stage">
    <div className="stage-grid" aria-hidden="true" />
    <div className="stage-halo" aria-hidden="true" />
    <div className="stage-floor" aria-hidden="true" />
    {profile.model && modelReady && !failed ? createElement('model-viewer', {
      className: 'avatar-model', src: publicAsset(profile.model), alt: 'Interactive upper-body 3D portrait of Senith Kuruvitage',
      'camera-controls': true, 'disable-zoom': true, 'auto-rotate': motion || undefined,
      'rotation-per-second': '12deg', 'shadow-intensity': '0.65', 'camera-orbit': '0deg 75deg 2.5m',
      'interaction-prompt': 'none', onError: () => setFailed(true),
    }) : profile.portrait ? <img className="portrait" src={publicAsset(profile.portrait)} alt={profile.name} /> :
      <div className="avatar-placeholder" aria-label="Abstract SK spatial identity">
        <div className="orb"><div className="orb-core">SK</div></div>
        <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
      </div>}
    <div className="stage-caption"><span className="stage-dot" /> {profile.model && modelReady && !failed ? 'Interactive 3D portrait' : profile.portrait ? 'Portrait' : 'Spatial identity'}</div>
    {profile.model && modelReady && !failed && <button className="stage-control" onClick={() => setMotion(v => !v)}>{motion ? 'Pause rotation' : 'Rotate model'}</button>}
  </div>
}
