import { useEffect, useRef } from 'react'
import { QUESTS } from '../data/quests.js'
import { RM } from '../lib/env.js'
import { wormScrub } from '../lib/worm.js'
export default function Missions() {
  const ms = useRef(null), ql = useRef(null), wf = useRef(null), wh = useRef(null)
  useEffect(() => { const w = wormScrub(ms.current, ql.current, wf.current, wh.current, { reduced: RM }); return () => w.destroy() }, [])
  return (
    <section id="missions"><div className="wrap">
      <div className="rv"><span className="tag">// quest tracker</span><h2>Always on the next quest.</h2><p className="lead">What I’m working on learning right now.</p></div>
      <div className="ms" ref={ms}>
        <div className="box lvl rv"><span className="mono" style={{ fontSize: 12, color: 'var(--mut)' }}>Current loop</span><div className="big">MY SKILL TREE HAS UNSPENT POINTS.</div><div className="bar" aria-hidden="true"><i /></div></div>
        <div id="ql" ref={ql}>
          {QUESTS.map(q => <div className="q rv" key={q[0]}><b>{q[0]}</b><span>{q[1]}</span><em>{q[2]}</em></div>)}
          <div className="worm" aria-hidden="true"><i className="wf" ref={wf} /><b className="wh" ref={wh} /></div>
        </div>
      </div>
    </div></section>
  )
}
