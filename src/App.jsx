import React, { useEffect, useMemo, useRef, useState } from 'react'

const IMG = (n) => `${import.meta.env.BASE_URL}img/${n}`
const AUDIO = `${import.meta.env.BASE_URL}music.mp3`

/* ---------- helpers ---------- */
function Type({ text, delay = 0, speed = 55, className = '' }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let iv
    const t = setTimeout(() => {
      iv = setInterval(() => setN((v) => (v >= text.length ? (clearInterval(iv), v) : v + 1)), speed)
    }, delay * 1000)
    return () => { clearTimeout(t); clearInterval(iv) }
  }, [text, delay, speed])
  const chars = useMemo(() => (typeof Intl !== 'undefined' && Intl.Segmenter ? Array.from(new Intl.Segmenter('mr', { granularity: 'grapheme' }).segment(text), (s) => s.segment) : Array.from(text)), [text])
  return <span className={className}>{chars.slice(0, n).join('')}<i className="caret" style={{ opacity: n < chars.length ? 1 : 0 }} /></span>
}

const Rise = ({ d = 0, className = '', children, as: T = 'div' }) => (
  <T className={`rise ${className}`} style={{ animationDelay: `${d}s` }}>{children}</T>
)

function Bokeh({ count = 26 }) {
  const items = useMemo(() => Array.from({ length: count }, (_, i) => ({
    x: Math.random() * 100, s: 6 + Math.random() * 22, d: Math.random() * 8,
    t: 7 + Math.random() * 8, o: 0.25 + Math.random() * 0.55,
  })), [count])
  return <div className="layer bokeh">{items.map((b, i) => (
    <span key={i} style={{ left: `${b.x}%`, width: `${b.s}cqw`, height: `${b.s}cqw`, animationDelay: `-${b.d}s`, animationDuration: `${b.t}s`, '--o': b.o }} />
  ))}</div>
}

function Petals({ count = 16 }) {
  const items = useMemo(() => Array.from({ length: count }, () => ({
    x: Math.random() * 100, d: Math.random() * 10, t: 8 + Math.random() * 6, s: 2 + Math.random() * 2.4,
    h: Math.random() > 0.5 ? 28 : 42,
  })), [count])
  return <div className="layer petals">{items.map((p, i) => (
    <span key={i} style={{ left: `${p.x}%`, width: `${p.s}cqw`, height: `${p.s * 1.3}cqw`, animationDelay: `-${p.d}s`, animationDuration: `${p.t}s`, background: `hsl(${p.h} 95% 55%)` }} />
  ))}</div>
}

const Flourish = ({ d = 0 }) => (
  <Rise d={d} className="flourish">
    <svg viewBox="0 0 300 30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M8 15h110M182 15h110" />
      <path d="M118 15c10 0 12-9 22-9s6 9 10 9-4 9-10 9-12-9-22-9z" transform="translate(0 -0)" />
      <circle cx="150" cy="15" r="3" fill="currentColor" />
      <path d="M130 15c6-8 14-8 20 0M150 15c6 8 14 8 20 0" />
    </svg>
  </Rise>
)

const Rings = () => (
  <svg className="rings" viewBox="0 0 120 70">
    <defs>
      <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff3b0" /><stop offset=".5" stopColor="#d9a53a" /><stop offset="1" stopColor="#8a5a12" />
      </linearGradient>
    </defs>
    <ellipse cx="42" cy="40" rx="26" ry="24" fill="none" stroke="url(#gold)" strokeWidth="8" />
    <ellipse cx="78" cy="40" rx="26" ry="24" fill="none" stroke="url(#gold)" strokeWidth="8" />
    <path d="M60 8l8 9-8 9-8-9z" fill="#fff" stroke="#c8d8e8" strokeWidth="1.5" />
  </svg>
)

/* ---------- section wrapper: mounts content (and replays its animations) each time it scrolls into view ---------- */
function Section({ cls, bg, hold, children }) {
  const ref = useRef(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); io.disconnect() } },
      { threshold: 0.3, rootMargin: '0px 0px -10% 0px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <section ref={ref} className={`scene ${cls} ${vis ? 'in' : ''}`}>
      {bg}
      {vis && !hold && children}
    </section>
  )
}

const ScrollHint = () => <div className="hint"><span>खाली स्क्रोल करा</span><i /></div>

const S1bg = (
  <>
    <div className="layer paper" />
    <img className="layer-img top kb" src={IMG('s1top.jpg')} alt="" />
    <img className="layer-img bot kb" src={IMG('s1bot.jpg')} alt="" />
    <div className="glow" />
  </>
)
const S1 = (
  <>
    <img className="gan" src={IMG('s1gan.jpg')} alt="Ganesha" />
    <Bokeh count={18} />
    <Rise d={1.0} className="abs ganname"><span>॥ श्री गणेशाय नमः ॥</span></Rise>
    <div className="abs title1">
      <Rise d={1.6} className="big"><span>साखरपुडा</span></Rise>
      <Rise d={2.2} className="mid">समारंभ</Rise>
    </div>
    <div className="abs names1">
      <Rise d={3.0} as="span" className="nm">उर्वी</Rise>
      <Rise d={3.4} as="span" className="pop"><Rings /></Rise>
      <Rise d={3.0} as="span" className="nm">ऋषिकेश</Rise>
    </div>
    <Rise d={4.0} className="abs date1">२०.१२.२०२६</Rise>
    <ScrollHint />
  </>
)

const S2 = (
  <>
    <Bokeh count={14} /><Petals />
    <div className="abs panel2">
      <Rise d={0.4} className="greet">सप्रेम नमस्कार,<br />आपणांस आग्रहाचे निमंत्रण !</Rise>
      <div className="evt"><Type text="साखरपुडा समारंभ" delay={1.2} speed={90} /></div>
      <Rise d={2.8} className="gold nameL">कु. उर्वी</Rise>
      <Rise d={3.4} className="sub">सौ. अमिता व श्री. अनिरुद्ध अभ्यंकर यांची सुकन्या</Rise>
      <Rise d={4.4} className="and">आणि</Rise>
      <Rise d={5.0} className="gold nameL">चि. ऋषिकेश</Rise>
      <Rise d={5.6} className="sub">सौ. मनिषा व श्री. मनोहर महाडिक यांचे चिरंजीव</Rise>
    </div>
  </>
)

const S3 = (
  <>
    <Bokeh count={18} />
    <div className="abs panel3">
      <div className="head"><Type text="॥ कार्यक्रम ॥" delay={0.3} speed={110} /></div>
      <Flourish d={1.2} />
      <Rise d={2.1} className="date">रविवार दि. २०/१२/२०२६ रोजी</Rise>
      <Rise d={2.6} className="time">सायंकाळी ६ वा.</Rise>
      <Rise d={3.5} className="head h2">॥ स्थळ ॥</Rise>
      <Flourish d={3.9} />
      <Rise d={4.3} className="venue">हॉटेल पार्ले इंटरनॅशनल<br />(क्रिस्टल हॉल)</Rise>
      <Rise d={4.7} className="addr">बी. एन. अगरवाल कमर्शियल कॉम्प्लेक्स,<br />विलेपार्ले रेल्वे स्टेशनसमोर,<br />विलेपार्ले (पूर्व), मुंबई – ४०००५७.</Rise>
      <Rise d={5.4} className="mapwrap"><a className="map" href="https://www.google.com/maps/search/?api=1&query=Hotel+Parle+International+Crystal+Hall+Vile+Parle+East+Mumbai" target="_blank" rel="noreferrer">📍 नकाशावर स्थळ पहा</a></Rise>
    </div>
  </>
)

const S4 = (up) => (
  <>
    <Bokeh count={14} /><Petals count={10} />
    <div className="abs panel4">
      <Rise d={0.6} className="verse">नाती जन्मोजन्मींची, परमेश्वराने ठरवलेली</Rise>
      <Rise d={1.5} className="verse">उर्वी आणि ऋषिकेश यांची जमली जोडी</Rise>
      <Rise d={2.4} className="verse">प्रेम भरल्या रेशीम गाठीत बांधणारी...</Rise>
      <Rise d={3.6} className="head h2">॥ निमंत्रक ॥</Rise>
      <Flourish d={4.0} />
      <Rise d={4.5} className="fam">समस्त महाडिक आणि<br />अभ्यंकर परिवार</Rise>
      <Rise d={5.5} className="note">॥ शुभकार्यास आपली उपस्थिती प्रार्थनीय ॥</Rise>
    </div>
    <Rise d={6.5} className="abs again"><button onClick={up}>↑ पुन्हा पहा</button></Rise>
  </>
)

/* living illustration: the whole scene is drawn on a WebGL mesh that is bent in real time
   (heads nod, bodies breathe + sway, saree flutters, leaves / garlands / bells swing) */
const VS = `
attribute vec2 a; varying vec2 uv; uniform float t;
vec2 rot(vec2 p, vec2 c, float an, float w){ vec2 d=p-c; float s=sin(an),k=cos(an); return (vec2(k*d.x-s*d.y, s*d.x+k*d.y)-d)*w; }
float blob(vec2 p, vec2 c, vec2 r){ vec2 d=(p-c)/r; return exp(-dot(d,d)); }
void main(){
  uv=a; vec2 p=a; vec2 o=vec2(0.);
  // couple body: breathing + slow sway about the feet
  float wb=blob(a,vec2(.49,.69),vec2(.21,.25));
  float up=clamp((.93-a.y)/.4,0.,1.);
  o.x+=wb*up*.0035*sin(t*.9);
  o.y-=wb*up*.004*(sin(t*1.9)*.5+.5);
  // heads nod / tilt about the neck
  o+=rot(a,vec2(.424,.605),.035*sin(t*1.25)+.01*sin(t*2.7),blob(a,vec2(.424,.53),vec2(.085,.075)));
  o+=rot(a,vec2(.59,.635),.04*sin(t*1.05+1.3)+.01*sin(t*2.3),blob(a,vec2(.59,.565),vec2(.07,.065)));
  // clasped hands / arms soft motion, saree + dhoti flutter
  o.x+=blob(a,vec2(.60,.84),vec2(.07,.14))*.0045*sin(t*2.1+a.y*16.);
  o.x+=blob(a,vec2(.34,.88),vec2(.06,.09))*.003*sin(t*1.7+a.y*14.+1.);
  // banana leaves
  o+=rot(a,vec2(.02,.60),.022*sin(t*1.1),blob(a,vec2(.08,.50),vec2(.12,.12)));
  o+=rot(a,vec2(.98,.60),-.022*sin(t*1.0+1.),blob(a,vec2(.90,.50),vec2(.12,.12)));
  // hanging garlands + flower strings
  float g=blob(a,vec2(.03,.4),vec2(.05,.4))+blob(a,vec2(.97,.4),vec2(.05,.4))+blob(a,vec2(.09,.3),vec2(.03,.25))+blob(a,vec2(.91,.3),vec2(.03,.25));
  o.x+=g*.0018*sin(t*1.5+a.y*9.);
  o.y+=blob(a,vec2(.5,.04),vec2(.5,.04))*.0012*sin(t*1.3+a.x*12.);
  // temple bells
  o+=rot(a,vec2(.19,.17),.09*sin(t*1.8),blob(a,vec2(.19,.215),vec2(.035,.035)));
  o+=rot(a,vec2(.26,.115),.09*sin(t*1.6+1.),blob(a,vec2(.26,.15),vec2(.03,.03)));
  o+=rot(a,vec2(.74,.115),.09*sin(t*1.7+2.),blob(a,vec2(.74,.15),vec2(.03,.03)));
  o+=rot(a,vec2(.81,.17),.09*sin(t*1.9+.5),blob(a,vec2(.81,.215),vec2(.035,.035)));
  p+=o;
  gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);
}`
const FS = `
precision mediump float; varying vec2 uv; uniform sampler2D tx; uniform float t;
void main(){
  vec3 c=texture2D(tx,uv).rgb;
  // drifting warm light from the right + soft twinkle
  float beam=exp(-pow((uv.x-.72)*3.2+(uv.y-.25)*1.4,2.))*(.5+.5*sin(t*.8));
  c+=vec3(1.,.75,.35)*beam*.05;
  gl_FragColor=vec4(c,1.);
}`
function Couple({ src }) {
  const cv = useRef(null)
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const canvas = cv.current
    const gl = canvas.getContext('webgl', { antialias: true, alpha: false })
    if (!gl) return
    const sh = (type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); return s }
    const pr = gl.createProgram()
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return
    gl.useProgram(pr)
    const NX = 36, NY = 64, v = [], idx = []
    for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) v.push(x / NX, y / NY)
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const i = y * (NX + 1) + x; idx.push(i, i + 1, i + NX + 1, i + 1, i + NX + 2, i + NX + 1) }
    const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW)
    const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const tl = gl.getUniformLocation(pr, 't')
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    let raf = 0, alive = true, visible = true
    const t0 = performance.now()
    const size = () => {
      const w = Math.min(720, Math.round(canvas.clientWidth * Math.min(devicePixelRatio || 1, 2)))
      if (w && canvas.width !== w) { canvas.width = w; canvas.height = Math.round(w * 16 / 9) }
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    const draw = () => {
      raf = 0
      if (!alive) return
      if (visible) {
        size(); gl.uniform1f(tl, (performance.now() - t0) / 1000)
        gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0)
      }
      raf = requestAnimationFrame(draw)
    }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); io.observe(canvas)
    const img = new Image()
    img.onload = () => {
      if (!alive) return
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img)
      setOk(true); raf = requestAnimationFrame(draw)
    }
    img.src = src
    return () => { alive = false; cancelAnimationFrame(raf); io.disconnect() }
  }, [src])
  return <canvas ref={cv} className="live" style={{ opacity: ok ? 1 : 0 }} />
}

const bgImg = (n) => (<><img className="fill" src={IMG(n)} alt="" /><img className="layer-img full" src={IMG(n)} alt="" /></>)


/* ---------- opening gate ---------- */
const GateDefs = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
    <defs>
      <linearGradient id="gld" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff1b8" /><stop offset=".45" stopColor="#e2b04a" /><stop offset=".7" stopColor="#b47b1e" /><stop offset="1" stopColor="#ffe08a" />
      </linearGradient>
      <radialGradient id="pnl" cx=".5" cy=".42" r=".75">
        <stop offset="0" stopColor="#5e0f1c" /><stop offset=".65" stopColor="#3a0710" /><stop offset="1" stopColor="#22040a" />
      </radialGradient>
    </defs>
  </svg>
)
const Mandala = ({ className }) => (
  <svg className={className} viewBox="-50 -50 100 100">
    <g fill="none" stroke="url(#gld)">
      <circle r="47" strokeWidth="1.2" /><circle r="43" strokeWidth=".6" strokeDasharray="1.5 2.5" />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d="M0 -41 C7 -33 7 -24 0 -18 C-7 -24 -7 -33 0 -41Z" strokeWidth=".9" transform={`rotate(${i * 22.5})`} />)}
      <circle r="18" strokeWidth=".9" />
    </g>
    {Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -17 C5 -12 5 -6 0 -3 C-5 -6 -5 -12 0 -17Z" fill="url(#gld)" transform={`rotate(${i * 45 + 22.5})`} />)}
    <circle r="4.5" fill="url(#gld)" />
  </svg>
)
const Lotus = ({ className }) => (
  <svg className={className} viewBox="-50 -40 100 60">
    <g fill="none" stroke="url(#gld)" strokeWidth="1.1">
      {[-62, -32, 0, 32, 62].map((a) => <path key={a} d="M0 8 C12 -6 10 -22 0 -34 C-10 -22 -12 -6 0 8Z" transform={`rotate(${a} 0 8)`} />)}
      <path d="M-40 12 Q0 22 40 12" /><path d="M-30 17 Q0 25 30 17" strokeDasharray="1.5 2.5" />
    </g>
    <path d="M0 6 C6 -2 5 -12 0 -20 C-5 -12 -6 -2 0 6Z" fill="url(#gld)" />
  </svg>
)
const DoorArt = () => (
  <>
    <svg className="door-frame" viewBox="0 0 100 100" preserveAspectRatio="none">
      <rect x="5" y="2" width="90" height="96" fill="none" stroke="url(#gld)" strokeWidth="2.4" vectorEffect="non-scaling-stroke" />
      <rect x="9" y="3.6" width="82" height="92.8" fill="none" stroke="#e8c36a55" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
    <Mandala className="door-top" />
    <Lotus className="door-bot" />
  </>
)
const Divider = () => (
  <svg className="divider" viewBox="0 0 200 16">
    <path d="M10 8H82M118 8H190" stroke="#e2b04a" strokeWidth="1" />
    <circle cx="6" cy="8" r="1.6" fill="#e2b04a" /><circle cx="194" cy="8" r="1.6" fill="#e2b04a" />
    <path d="M100 1l7 7-7 7-7-7z" fill="url(#gld)" /><path d="M86 8l5-3.5v7zM114 8l-5-3.5v7z" fill="#e2b04a" />
  </svg>
)
const Bell = ({ x, d }) => (
  <svg className="bell" style={{ left: x, animationDelay: d }} viewBox="0 0 30 60">
    <path d="M15 0v14" stroke="#d9a53a" strokeWidth="2" />
    <path d="M5 40c0-14 4-26 10-26s10 12 10 26z" fill="url(#bg)" /><rect x="3" y="39" width="24" height="4" rx="2" fill="#b9801f" /><circle cx="15" cy="50" r="4" fill="#8a5a12" />
    <defs><linearGradient id="bg" x1="0" x2="1"><stop offset="0" stopColor="#8a5a12" /><stop offset=".5" stopColor="#ffe08a" /><stop offset="1" stopColor="#8a5a12" /></linearGradient></defs>
  </svg>
)
function Dust({ count = 26 }) {
  const items = useMemo(() => Array.from({ length: count }, () => ({
    x: Math.random() * 100, y: Math.random() * 100, s: 0.5 + Math.random() * 1.3, d: Math.random() * 6, t: 4 + Math.random() * 5,
  })), [count])
  return <div className="dust">{items.map((p, i) => (
    <span key={i} style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.s}cqw`, height: `${p.s}cqw`, animationDelay: `-${p.d}s`, animationDuration: `${p.t}s` }} />
  ))}</div>
}
function Gate({ onOpen }) {
  const [opening, setOpening] = useState(new URLSearchParams(location.search).has('opening'))
  const [gone, setGone] = useState(false)
  const go = () => {
    if (opening) return
    setOpening(true); onOpen()
    setTimeout(() => setGone(true), 3000)
  }
  if (gone) return null
  return (
    <div className={`gate ${opening ? 'opening' : ''}`}>
      <GateDefs />
      <div className="door l"><DoorArt /></div>
      <div className="door r"><DoorArt /></div>
      <div className="gate-glow" />
      <Dust />
      <div className="toran"><Bell x="14%" d="0s" /><Bell x="40%" d="-.6s" /><Bell x="62%" d="-1.1s" /><Bell x="86%" d="-.3s" /></div>
      <div className="seal">
        <svg className="seal-frame" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M1 99.5V17Q1 11 9 9.5Q33 6 50 .5Q67 6 91 9.5Q99 11 99 17V99.5Z" fill="url(#pnl)" stroke="url(#gld)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <path d="M4 97V18.5Q4 13.5 11 12.3Q34 9 50 4.2Q66 9 89 12.3Q96 13.5 96 18.5V97Z" fill="none" stroke="#e8c36a66" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        <Rings />
        <div className="s-a">॥ श्री गणेशाय नमः ॥</div>
        <div className="s-b"><span className="s-b1">साखरपुडा</span><span className="s-b2">समारंभ</span></div>
        <Divider />
        <div className="s-c">उर्वी <span className="amp">&amp;</span> ऋषिकेश</div>
        <div className="s-date">रविवार, २० डिसेंबर २०२६</div>
        <button className="tap" onClick={go}><span>निमंत्रण उघडा</span></button>
        <div className="s-d">वरील बटण दाबा</div>
      </div>
    </div>
  )
}

/* ---------- app ---------- */
export default function App() {
  const [cur, setCur] = useState(0)
  const skip = new URLSearchParams(location.search).has('scene') || new URLSearchParams(location.search).has('y')
  const [open, setOpen] = useState(skip)
  const [muted, setMuted] = useState(true)
  const audio = useRef(null)
  const deck = useRef(null)
  
  const playMusic = () => {
    const a = audio.current
    if (a && a.paused) { a.volume = 0.8; a.play().then(() => setMuted(false)).catch(() => {}) }
  }
  const toggle = (e) => {
    e.stopPropagation()
    const a = audio.current
    if (a.paused) { a.play().then(() => setMuted(false)).catch(() => {}) } else { a.pause(); setMuted(true) }
  }
  useEffect(() => {
    const el = deck.current
    let raf = 0
    const update = () => {
      raf = 0
      const vh = el.clientHeight
      const kids = Array.from(el.children)
      let best = 0
      kids.forEach((k, i) => {
        const r = k.getBoundingClientRect()
        const p = (r.top + r.height / 2 - vh / 2) / vh   // -1..1 as it passes the centre
        k.style.setProperty('--p', Math.max(-1.5, Math.min(1.5, p)).toFixed(3))
        if (Math.abs(p) < Math.abs(kids[best].getBoundingClientRect().top + kids[best].offsetHeight / 2 - vh / 2) / vh) best = i
      })
      setCur(best)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(update) }
    el.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    update()
    return () => { el.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])
  useEffect(() => { const q = new URLSearchParams(location.search).get('scene'); if (q) deck.current.children[+q].scrollIntoView(); const y = new URLSearchParams(location.search).get('y'); if (y) deck.current.scrollTop = +y }, [])
  const goTo = (i) => deck.current.children[i].scrollIntoView({ behavior: 'smooth' })
  const up = () => deck.current.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <div className="page">
      <audio ref={audio} src={AUDIO} loop preload="auto" />
      <div className="wrap">
        <main className={`deck ${open ? '' : 'locked'}`} ref={deck}>
          <Section cls="s1" hold={!open} bg={S1bg}>{S1}</Section>
          <Section cls="s2" hold={!open} bg={<>{bgImg('s2.jpg')}<Couple src={IMG('s2.jpg')} /></>}>{S2}</Section>
          <Section cls="s3" hold={!open} bg={<>{bgImg('s3.jpg')}<div className="scrim s3scrim" /></>}>{S3}</Section>
          <Section cls="s4" hold={!open} bg={<>{bgImg('s4.jpg')}<div className="scrim s4scrim" /></>}>{S4(up)}</Section>
        </main>
        {!open && <Gate onOpen={() => { setOpen(true); playMusic() }} />}
        <button className="snd" onClick={toggle} aria-label="music">{muted ? '🔇' : '🔊'}</button>
        <nav className="dots">{[0, 1, 2, 3].map((i) => <i key={i} className={i === cur ? 'on' : ''} onClick={() => goTo(i)} />)}</nav>
      </div>
    </div>
  )
}
