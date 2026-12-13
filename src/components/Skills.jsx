import { useState } from 'react'
import { SKILLS } from '../data/skills.js'
import { blip } from '../lib/sound.js'
const ci = ['#B6FF00', '#22D3EE', '#A78BFA', '#E8ECF6']
export default function Skills() {
  const [[si, sj], setSel] = useState([0, 0])
  const b = SKILLS[si], n = b.n[sj]
  return (
    <section id="skills"><div className="wrap">
      <div className="rv"><span className="tag">// skill tree</span><h2>The developer loadout.</h2><p className="lead">The tools I use and am growing into. Hover or focus a node for context.</p></div>
      <div className="tree rv">
        <div className="box branches" id="branches">
          {SKILLS.map((g, i) => (
            <div className="branch" key={g.g}><h3>{g.g}</h3>
              {g.n.map((k, j) => (
                <button key={k[0]} className={'node' + (i === si && j === sj ? ' on' : '')}
                  onMouseEnter={() => { setSel([i, j]); blip(520) }} onFocus={() => setSel([i, j])} onClick={() => { setSel([i, j]); blip(520) }}>{k[0]}</button>
              ))}
            </div>
          ))}
        </div>
        <aside className="box info" id="info" aria-live="polite">
          <span className="tag" style={{ color: ci[si] }}>{b.g}</span><h4>{n[0]}</h4><p>{n[1]}</p>
          <span className="mono" style={{ fontSize: 12, color: 'var(--mut)' }}>No proficiency score. Just what I use.</span>
        </aside>
      </div>
    </div></section>
  )
}
