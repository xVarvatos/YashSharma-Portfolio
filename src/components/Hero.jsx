import Avatar from './Avatar.jsx'
import Icon from './Icon.jsx'
import { SOCIALS } from '../data/socials.js'
import { linkProps } from '../lib/links.js'
export default function Hero() {
  return (
    <section className="hero" id="hero"><div className="wrap">
      <div>
        <span className="pill"><i className="dot" />PLAYER 01 — YASH SHARMA</span>
        <h1>BUILDING IDEAS.<br />DEBUGGING <span>REALITY.</span></h1>
        <p className="sub">Engineering Student | Developer | AIML Enthusiast</p>
        <div className="cta"><a className="btn fill" href="#about">ENTER MY WORLD</a><a className="btn" href="#projects">VIEW PROJECTS</a></div>
        <div className="hsoc">{SOCIALS.map(s => <a key={s[1]} {...linkProps(s, 1)}><Icon k={s[1]} size={20} /></a>)}</div>
      </div>
      <div className="avatar">
        <Avatar />
        <div className="hud box"><b>YASH SHARMA</b>
          <span className="mono" style={{ color: 'var(--g)', fontSize: 12 }}><i className="dot" style={{ display: 'inline-block', marginRight: 6 }} />ONLINE</span>
          <dl><dt>Role</dt><dd>Aspiring Developer</dd><dt>Edu</dt><dd>B.Tech AIML, Yr 2</dd><dt>Base</dt><dd>India</dd></dl>
        </div>
      </div>
    </div></section>
  )
}
