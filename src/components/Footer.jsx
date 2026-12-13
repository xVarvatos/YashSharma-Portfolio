import Icon from './Icon.jsx'
import TechText from './TechText.jsx'
import { WORDMARK } from '../data/wordmark.js'
import { SOCIALS } from '../data/socials.js'
import { linkProps } from '../lib/links.js'
export default function Footer() {
  return (
    <footer>
      <div className="wm"><div className="wmbox"><TechText {...WORDMARK} /></div><p className="wmhint" aria-hidden="true">drag the letters · click to kick</p></div>
      <div className="wrap"><span>© 2026 Yash Sharma</span>
      <div className="fsoc">{SOCIALS.map(s => <a key={s[1]} {...linkProps(s, 1)}><Icon k={s[1]} size={18} /></a>)}</div>
      <span className="mono">Built to keep learning.</span></div></footer>
  )
}
