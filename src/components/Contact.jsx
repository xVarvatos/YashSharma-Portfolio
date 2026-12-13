import Icon from './Icon.jsx'
import { CONFIG } from '../data/config.js'
import { SOCIALS, LINKS, TERM, hr } from '../data/socials.js'
import { linkProps } from '../lib/links.js'
export default function Contact() {
  return (
    <section id="contact"><div className="wrap"><div className="cn">
      <div className="rv"><span className="tag">// open channel</span><h2>Ready to connect?</h2><p className="lead">Open to internships, collaborations, and conversations about software and AI.</p>
        <div className="lk" id="lk">{SOCIALS.map(s => (
          <a key={s[1]} className="soc" {...linkProps(s)}>
            <span className="si"><Icon k={s[1]} size={22} /></span>
            <span><b>{s[0].toUpperCase()}</b><span className="sd">{s[1] === 'email' ? CONFIG.email : s[2]}</span></span>
            <span className="ar" aria-hidden="true">↗</span>
          </a>))}</div>
        {LINKS.length === 0 && <p className="soon">Contact links are on the way.</p>}
      </div>
      <div className="box term rv" id="termwrap">
        <div className="th"><i /><i /><i /><span style={{ marginLeft: 8 }}>yash@portfolio:~</span></div>
        <div className="tb" id="tb">{TERM.map((l, i) => (
          <span key={i}>{l[0] && <span className="k">{l[0]}</span>}
            {l[1].startsWith('email: ') ? <>email: <a href={hr(['Email', 'email'])} target="_blank" rel="noopener noreferrer">{CONFIG.email}</a></> : l[1]}
            {i < TERM.length - 1 ? '\n' : ''}</span>))}</div>
      </div>
    </div></div></section>
  )
}
