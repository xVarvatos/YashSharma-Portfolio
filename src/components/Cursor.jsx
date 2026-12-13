import { useEffect, useRef } from 'react'
import { RM } from '../lib/env.js'
export default function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches || RM) return
    document.body.classList.add('cc')
    const cu = ref.current; let tx = 0, ty = 0, x = 0, y = 0, raf
    const mm = e => { tx = e.clientX; ty = e.clientY }
    const mo = e => cu.classList.toggle('h', !!(e.target.closest && e.target.closest('a,button')))
    const loop = () => { x += (tx - x) * .2; y += (ty - y) * .2; cu.style.transform = `translate(${x}px,${y}px)`; raf = requestAnimationFrame(loop) }
    addEventListener('mousemove', mm); document.addEventListener('mouseover', mo); loop()
    return () => { cancelAnimationFrame(raf); removeEventListener('mousemove', mm); document.removeEventListener('mouseover', mo); document.body.classList.remove('cc') }
  }, [])
  return <div id="cur" ref={ref} aria-hidden="true" />
}
