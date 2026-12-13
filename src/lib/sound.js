let on = false, ctx
export const setSfx = v => { on = v }
export function blip(f = 620) {
  if (!on) return
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)()
    const o = ctx.createOscillator(), g = ctx.createGain()
    o.frequency.value = f; o.type = 'square'; g.gain.value = .03
    g.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + .09)
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + .09)
  } catch (e) {}
}
