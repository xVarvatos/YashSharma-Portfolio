import { useCallback, useEffect, useRef, useState } from 'react'
import { PROJECTS } from '../data/projects.js'
import { ART } from '../data/art.js'
import { blip } from '../lib/sound.js'
const colors = ['var(--g)', 'var(--c)', 'var(--p)', '#F5C542']
const Chips = ({ t }) => t.map(x => <span className="chip" key={x}>{x}</span>)
export default function Projects() {
  const [open, setOpen] = useState(null)
  const last = useRef(null), closeBtn = useRef(null), box = useRef(null)
  const close = useCallback(() => setOpen(null), [])
  useEffect(() => {
    if (open === null) return
    document.body.style.overflow = 'hidden'; closeBtn.current.focus()
    const key = e => {
      if (e.key === 'Escape') close()
      if (e.key === 'Tab') {
        const f = box.current.querySelectorAll('button,a[href]'), a = f[0], z = f[f.length - 1]
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
      }
    }
    document.addEventListener('keydown', key)
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', key); if (last.current) last.current.focus() }
  }, [open, close])
  const p = open !== null ? PROJECTS[open] : null
  return (
    <section id="projects"><div className="wrap">
      <div className="rv"><span className="tag">// quest log</span><h2>Ideas turned into quests.</h2><p className="lead">Select a quest to open its briefing.</p></div>
      <div className="pg" id="pg">
        {PROJECTS.map((x, i) => (
          <button key={x.t} className={'box card rv' + (x.big ? ' big' : '')} data-p={i} onClick={e => { last.current = e.currentTarget; setOpen(i); blip(700) }}>
            <div className="art"><span className="lbl">{x.tag}</span><svg viewBox="0 0 600 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ART[i] }} /></div>
            <div className="bd"><span className="st">{x.s}</span><h3>{x.t}</h3><p>{x.d}</p><div className="chips"><Chips t={x.tech} /></div></div>
          </button>
        ))}
      </div>
    </div>
    <div className={'modal' + (p ? ' open' : '')} id="modal" role="dialog" aria-modal="true" aria-labelledby="mt" onClick={e => e.target === e.currentTarget && close()}>
      <div className="box mbox" id="mbox" ref={box} style={{ '--ac': colors[open] }}>
        <button className="ibtn x" id="mx" aria-label="Close" ref={closeBtn} onClick={close}>✕</button>
        <div id="mc">{p && <>
          <span className="st" style={{ color: colors[open] }}>{p.s}</span><h3 id="mt">{p.t}</h3>
          <p style={{ color: '#B8C0D6', margin: 0 }}>{p.full || p.d}</p>
          <ul>{p.f.map(f => <li key={f}>{f}</li>)}</ul>
          {p.note && <p className="mono" style={{ fontSize: 12, color: 'var(--mut)' }}>{p.note}</p>}
          <div className="chips" style={{ margin: '0 0 20px' }}><Chips t={p.tech} /></div>
          {(p.repo || p.live) && <div className="mlinks">
            {p.repo && <a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer">VIEW CODE</a>}
            {p.live && <a className="btn fill" href={p.live} target="_blank" rel="noopener noreferrer">LIVE DEMO</a>}
          </div>}
        </>}</div>
      </div>
    </div></section>
  )
}
