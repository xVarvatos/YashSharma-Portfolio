import { CONFIG } from '../data/config.js'
import { hr } from '../data/socials.js'
// Props for an external social/email anchor. Email opens Gmail compose in a new tab.
export function linkProps(s, title) {
  const m = s[1] === 'email'
  return {
    href: hr(s), target: '_blank', rel: 'noopener noreferrer',
    'aria-label': m ? `Email ${CONFIG.email} (opens Gmail in a new tab)` : `${s[0]} profile (opens in a new tab)`,
    ...(title ? { title: s[0] } : {})
  }
}
