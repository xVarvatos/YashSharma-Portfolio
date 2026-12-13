import { useState } from 'react'
import { setSfx, blip } from '../lib/sound.js'
const L = [['hero','Home'],['about','About'],['skills','Skills'],['projects','Projects'],['missions','Missions'],['contact','Contact']]
export default function Nav({ active }) {
  const [on, setOn] = useState(false)
  const toggle = () => { const n = !on; setOn(n); setSfx(n); blip(800) }
  return (
    <nav><div className="wrap">
      <a href="#hero" className="logo">YASH SHARMA</a>
      <div className="links" id="links">{L.map(([id, t], i) => <a key={id} href={'#' + id} className={i === active ? 'on' : ''}>{t}</a>)}</div>
      <div className="tools"><button className="ibtn" id="snd" aria-pressed={on} aria-label={`Sound effects, currently ${on ? 'on' : 'off'}`} title="Sound" onClick={toggle}>{on ? 'ON' : 'SFX'}</button></div>
    </div></nav>
  )
}
