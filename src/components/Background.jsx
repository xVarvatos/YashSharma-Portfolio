import { useEffect, useRef } from 'react'
import { RM } from '../lib/env.js'
import { createTunnel } from '../lib/tunnel.js'
// WebGL wormhole background + corner flames + depth HUD (scroll = warp-fly down the tunnel)
export default function Background() {
  const canvas = useRef(null), dv = useRef(null), db = useRef(null)
  useEffect(() => {
    let last = -1
    const t = createTunnel(canvas.current, {
      reduced: RM,
      onDepth: s => { const d = Math.round(s * 340); if (d !== last) { last = d; dv.current.textContent = String(d).padStart(3, '0'); db.current.style.width = s * 100 + '%' } }
    })
    return () => t.destroy()
  }, [])
  return (
    <>
      <canvas id="bg" ref={canvas} aria-hidden="true" />
      <div className="veil" aria-hidden="true" /><div className="flames" aria-hidden="true" />
      <div className="depth" aria-hidden="true">DEPTH <b ref={dv}>000</b>m<i><u ref={db} /></i></div>
      <div className="grid" aria-hidden="true" />
    </>
  )
}
