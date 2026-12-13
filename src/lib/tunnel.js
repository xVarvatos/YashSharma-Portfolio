/* Tunnel background: dependency-free WebGL wormhole of additive points.
   Walls ripple with simplex noise, scroll warp-flies the camera down the throat,
   the cursor banks the flight and parts the walls. Palette: indigo -> cyan -> neon green. */
const PAL = { low: [.10, .043, .27], mid: [.133, .827, .933], high: [.714, 1, 0], mote: [.56, .9, 1] }
const NOISE = `vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x,289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;
vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+1.0*C.xxx;vec3 x2=x0-i2+2.0*C.xxx;vec3 x3=x0-1.0+3.0*C.xxx;
i=mod(i,289.0);vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
float n_=1.0/7.0;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`
const VS = `attribute vec3 position;uniform mat4 uModel,uView,uProj;
uniform float uTime,uSize,uSwirl,uScale,uDpr,uRepelRadius,uRepelStrength,uActivity;
uniform vec3 uLow,uMid,uHigh,uCursor;varying vec3 vColor;
${NOISE}
void main(){
  vec3 wp=vec3(position.x*7.0,0.0,position.z*25.0);wp.x+=position.y*6.0;
  float wn=snoise(vec3(wp.x*0.08,wp.z*0.08,uTime*0.15))*2.0;wn+=snoise(vec3(wp.x*0.16,wp.z*0.16,uTime*0.3))*0.8;
  float sliceR=sqrt(max(0.0,17.64-position.z*position.z));float maxW=9.2195*sliceR;
  float ang=wp.x/(maxW+0.001)*3.14159265;
  ang+=snoise(vec3(position.x*15.0,position.y*15.0,uTime*0.1))*0.35;
  float jz=snoise(vec3(position.y*15.0,position.z*15.0,uTime*0.1))*4.0;
  ang+=snoise(vec3(position.x*5.0,position.y*5.0,uTime*0.2))*3.0*uSwirl;
  float r=12.0-wn;
  vec3 tp=vec3(r*sin(ang),-r*cos(ang),wp.z+jz)*uScale;
  vec4 mp=uModel*vec4(tp,1.0);vec3 toP=mp.xyz-uCursor;
  mp.xyz+=normalize(toP+vec3(0.0001))*smoothstep(uRepelRadius,0.0,length(toP))*uRepelStrength*uActivity;
  vec4 mv=uView*mp;
  float m=clamp(smoothstep(-3.0,3.0,position.y+position.x*0.5),0.0,1.0);
  vColor=mix(mix(uLow,uMid,smoothstep(0.0,0.55,m)),uHigh,smoothstep(0.55,1.0,m));
  gl_PointSize=max(uSize*(10.0/-mv.z)*uDpr,1.5*uDpr);gl_Position=uProj*mv;}`
const FS = `precision mediump float;uniform float uOpacity,uBrightness,uAppear;varying vec3 vColor;
void main(){float l=length(gl_PointCoord-0.5);if(l>0.5)discard;
gl_FragColor=vec4(vColor*uBrightness,smoothstep(0.5,0.1,l)*uOpacity*uAppear);}`
const MVS = `attribute vec3 position;attribute float size;uniform mat4 uView,uProj;uniform vec3 uCam;uniform float uTime,uH;varying float vA;
vec3 warp(vec3 p,float t){float c=0.9,a=1.9,b=0.02,s=0.05;p*=2.;
p.x+=c*sin(s*t+a*p.y)+t*b;p.y+=c*cos(s*t+a*p.x);p.y+=c*sin(s*t+a*p.z)+t*b;
p.z+=c*cos(s*t+a*p.y);p.z+=c*sin(s*t+a*p.x)+t*b;p.x+=c*cos(s*t+a*p.z);return cos(p+vec3(1,2,4));}
void main(){vec3 v=position*4.0+warp(position,uTime)*1.2;vec4 mv=uView*vec4(v+uCam,1.0);
vA=(1.0-smoothstep(5.0,6.5,length(v)))*smoothstep(0.0,0.5,-mv.z);
gl_PointSize=max(size*uH/900.0/-mv.z,1.0);gl_Position=uProj*mv;}`
const MFS = `precision mediump float;uniform vec3 uColor;varying float vA;
void main(){float l=length(gl_PointCoord-0.5);if(l>0.5)discard;float t=smoothstep(0.5,0.0,l);gl_FragColor=vec4(uColor*t,t*vA*0.6);}`

const lerp = (a, b, t) => a + (b - a) * t
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

export function createTunnel(canvas, { reduced = false, onDepth } = {}) {
  const noop = { destroy() {} }
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false })
  if (!gl) return noop
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o }
  const prog = (v, f) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p }
  let A, B
  try { A = prog(VS, FS); B = prog(MVS, MFS) } catch (e) { console.error('Tunnel shader error:', e); return noop }
  const ul = (p) => (n) => gl.getUniformLocation(p, n), a = ul(A), b = ul(B)
  const buf = (data) => { const o = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, o); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return o }

  // parameter grid (sphere positions are remapped into the tunnel by the vertex shader)
  const small = innerWidth < 800, W = small ? 110 : 150, H = small ? 300 : 420, R = 4.2
  const grid = new Float32Array((W + 1) * (H + 1) * 3); let k = 0
  for (let iy = 0; iy <= H; iy++) { const th = iy / H * Math.PI; for (let ix = 0; ix <= W; ix++) { const ph = ix / W * Math.PI * 2; grid[k++] = -R * Math.cos(ph) * Math.sin(th); grid[k++] = R * Math.cos(th); grid[k++] = R * Math.sin(ph) * Math.sin(th) } }
  const gridBuf = buf(grid), nGrid = (W + 1) * (H + 1)
  const N = small ? 140 : 240, mp = new Float32Array(N * 3), ms = new Float32Array(N)
  for (let i = 0; i < N; i++) { mp[i * 3] = 2 * Math.random() - 1; mp[i * 3 + 1] = 2 * Math.random() - 1; mp[i * 3 + 2] = 2 * Math.random() - 1; ms[i] = 24 * (.4 + Math.random()) }
  const moteBuf = buf(mp), sizeBuf = buf(ms)
  const attr = (p, name, bufr, n) => { const l = gl.getAttribLocation(p, name); gl.bindBuffer(gl.ARRAY_BUFFER, bufr); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 0, 0); return l }

  const DPR = Math.min(window.devicePixelRatio || 1, 1.5), FOV = Math.PI / 4
  let proj = new Float32Array(16), cw = 1, ch = 1
  const resize = () => {
    cw = canvas.width = Math.floor(innerWidth * DPR); ch = canvas.height = Math.floor(innerHeight * DPR)
    gl.viewport(0, 0, cw, ch)
    const f = 1 / Math.tan(FOV / 2), asp = cw / ch, n = .1, fr = 400
    proj = new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (fr + n) / (n - fr), -1, 0, 0, 2 * fr * n / (n - fr), 0])
    if (reduced) draw()
  }
  const norm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l] }
  const cross = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]
  const dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2]

  const st = { sT: 0, sS: 0, sC: 0, mx: 0, my: 0, tx: 0, ty: 0, active: false, last: 0, act: 0, roll: 0, px: 0, py: 0, pz: 0, t0: performance.now() / 1000, start: performance.now() / 1000 }
  const onMove = (e) => { st.tx = e.clientX / innerWidth * 2 - 1; st.ty = -(e.clientY / innerHeight * 2 - 1); st.active = true; st.last = performance.now() }
  const onLeave = () => { st.active = false }
  const onScroll = () => { if (reduced) draw() }

  function draw() {
    const now = performance.now() / 1000, t = reduced ? 3 : now, dt = Math.min(.05, now - st.t0); st.t0 = now
    const smax = document.documentElement.scrollHeight - innerHeight
    st.sT = smax > 0 ? clamp(scrollY / smax, 0, 1) : 0
    if (reduced) { st.sS = st.sC = st.sT } else { st.sS = lerp(st.sS, st.sT, .10); st.sC = lerp(st.sC, st.sS, .06); st.mx = lerp(st.mx, st.tx, .06); st.my = lerp(st.my, st.ty, .06) }
    const sc = st.sC, mx = st.mx, my = st.my
    if (onDepth) onDepth(sc)
    const cam = [mx * .12, my * .12, 20 - sc * 34], tgt = [mx * .6, my * .6, cam[2] - 12]
    const z = norm([cam[0] - tgt[0], cam[1] - tgt[1], cam[2] - tgt[2]]), x = norm(cross([0, 1, 0], z)), y = cross(z, x)
    const view = new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, cam), -dot(y, cam), -dot(z, cam), 1])
    // cursor -> world point on z=0 plane
    let wx = 0, wy = 0, wz = 0
    if (st.active && !reduced) {
      const th = Math.tan(FOV / 2), asp = cw / ch
      const d = norm([x[0] * mx * asp * th + y[0] * my * th - z[0], x[1] * mx * asp * th + y[1] * my * th - z[1], x[2] * mx * asp * th + y[2] * my * th - z[2]])
      if (Math.abs(d[2]) > 1e-4) { const tt = -cam[2] / d[2]; if (tt > 0) { wx = cam[0] + d[0] * tt; wy = cam[1] + d[1] * tt; wz = cam[2] + d[2] * tt } }
    }
    st.px = lerp(st.px, wx, .12); st.py = lerp(st.py, wy, .12); st.pz = lerp(st.pz, wz, .12)
    st.act += (((st.active && (performance.now() - st.last) / 1000 < 3 && !reduced) ? 1 : 0) - st.act) * .06
    if (!reduced) st.roll += dt * (.065 + sc * .05)
    const c = Math.cos(st.roll), s = Math.sin(st.roll)
    const model = new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1])
    const appear = reduced ? 1 : clamp((now - st.start - .2) / 1.4, 0, 1)

    gl.clearColor(.031, .039, .071, 1); gl.clear(gl.COLOR_BUFFER_BIT)
    gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE)
    gl.useProgram(A)
    const l1 = attr(A, 'position', gridBuf, 3)
    gl.uniformMatrix4fv(a('uModel'), false, model); gl.uniformMatrix4fv(a('uView'), false, view); gl.uniformMatrix4fv(a('uProj'), false, proj)
    gl.uniform1f(a('uTime'), t); gl.uniform1f(a('uSize'), 3.2); gl.uniform1f(a('uSwirl'), .39 * (1 + sc * 1.5)); gl.uniform1f(a('uScale'), .17); gl.uniform1f(a('uDpr'), DPR)
    gl.uniform1f(a('uRepelRadius'), 2.4); gl.uniform1f(a('uRepelStrength'), .8); gl.uniform1f(a('uActivity'), st.act)
    gl.uniform3f(a('uLow'), ...PAL.low); gl.uniform3f(a('uMid'), ...PAL.mid); gl.uniform3f(a('uHigh'), ...PAL.high); gl.uniform3f(a('uCursor'), st.px, st.py, st.pz)
    gl.uniform1f(a('uOpacity'), 1.0); gl.uniform1f(a('uBrightness'), .4); gl.uniform1f(a('uAppear'), appear)
    gl.drawArrays(gl.POINTS, 0, nGrid); gl.disableVertexAttribArray(l1)
    gl.useProgram(B)
    const l2 = attr(B, 'position', moteBuf, 3), l3 = attr(B, 'size', sizeBuf, 1)
    gl.uniformMatrix4fv(b('uView'), false, view); gl.uniformMatrix4fv(b('uProj'), false, proj)
    gl.uniform3f(b('uCam'), cam[0], cam[1], cam[2]); gl.uniform1f(b('uTime'), t * 8); gl.uniform1f(b('uH'), ch); gl.uniform3f(b('uColor'), ...PAL.mote)
    gl.drawArrays(gl.POINTS, 0, N); gl.disableVertexAttribArray(l2); gl.disableVertexAttribArray(l3)
  }

  let raf = 0
  const loop = () => { draw(); raf = requestAnimationFrame(loop) }
  resize(); addEventListener('resize', resize); addEventListener('scroll', onScroll, { passive: true })
  if (!reduced) { addEventListener('mousemove', onMove); document.documentElement.addEventListener('mouseleave', onLeave); loop() }
  return {
    destroy() {
      cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('scroll', onScroll)
      removeEventListener('mousemove', onMove); document.documentElement.removeEventListener('mouseleave', onLeave)
      gl.deleteProgram(A); gl.deleteProgram(B); gl.deleteBuffer(gridBuf); gl.deleteBuffer(moteBuf); gl.deleteBuffer(sizeBuf)  // free GPU resources but keep the context usable (React dev StrictMode re-mounts on the same canvas)
    }
  }
}
