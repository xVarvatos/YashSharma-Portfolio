/* Scroll-scrubbed "worm": a neon path that draws down the quest list as you scroll.
   Same idea as a GSAP ScrollTrigger timeline (scrub: 1, start "top 90%", end "bottom 30%"),
   implemented dependency-free. Quests light up as the worm head reaches them. */
export function wormScrub(trigger, list, fill, head, { reduced = false, start = .9, end = .3, smooth = 4.5 } = {}) {
  let p = 0, target = 0, raf = 0, last = 0
  const qs = list.querySelectorAll('.q')
  const measure = () => {
    const r = trigger.getBoundingClientRect(), vh = innerHeight
    return Math.min(1, Math.max(0, (vh * start - r.top) / (vh * (start - end) + r.height)))
  }
  const paint = () => {
    fill.style.transform = `scaleY(${p})`; head.style.top = p * 100 + '%'
    const h = list.offsetHeight || 1
    qs.forEach(q => q.classList.toggle('on', p > 0 && p >= (q.offsetTop + q.offsetHeight / 2) / h))
  }
  const tick = (now) => {
    const dt = Math.min(.05, (now - last) / 1000); last = now
    target = measure(); p += (target - p) * (1 - Math.exp(-dt * smooth))   // ~1s catch-up, like scrub: 1
    if (Math.abs(target - p) < .0005) p = target
    paint(); raf = p !== target ? requestAnimationFrame(tick) : 0
  }
  const onScroll = () => {
    if (reduced) { p = target = measure(); paint(); return }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick) }
  }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll()
  return { destroy() { cancelAnimationFrame(raf); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll) } }
}
