import { createPortal } from 'react-dom'
import { useEffect, useRef, useState } from 'react'

type Particle = { x:number, y:number, vx:number, vy:number, radius:number, life:number }

function snowfall(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, moving = true) {
  const flakes: Particle[] = []
  const spray: Particle[] = []
  const banks = new Map<Element, number[]>()
  let width = 0, height = 0, frame = 0, last = performance.now()
  const random = Math.random

  function resize() {
    width = innerWidth
    height = innerHeight
    const scale = Math.min(devicePixelRatio, 2)
    canvas.width = width * scale
    canvas.height = height * scale
    ctx.scale(scale, scale)
    if (!moving) redraw()
    flakes.length = 0
    for (let i = 0; i < Math.min(160, width * height / 13500); i++) {
      const radius = 0.6 + random() ** 2 * 2
      flakes.push({x:random()*width, y:random()*height, vx:random()*6,
        vy:14+radius*18, radius, life:0.3+random()*0.6})
    }
  }

  // Sample the pointer's entire path so quick swipes also clear the drift.
  let previous: {x:number,y:number,time:number} | undefined
  const strokes: {x:number,y:number}[] = []
  function brush(e: PointerEvent) {
    const x = e.clientX, y = e.clientY
    if (previous && e.type === 'pointermove' && e.timeStamp-previous.time < 120) {
      const dx = previous.x-x, dy = previous.y-y
      const steps = Math.ceil(Math.hypot(dx,dy)/10)
      for (let i=1; i<steps; i++) strokes.push({x:x+dx*i/steps,y:y+dy*i/steps})
    }
    if (!moving) redraw()
    strokes.push({x,y})
    previous = {x,y,time:e.timeStamp}
  }

  function bank(el:Element, left:number, base:number, span:number, dt:number) {
    const ground = el === canvas
    const count = Math.ceil(span/3)
    let depths = banks.get(el)
    if (!depths || depths.length !== count) {
      depths = Array.from({length:count}, (_,i) => {
        const x = i*3
        return ground ? 16+6*Math.sin(x/80)+4*Math.cos(x/38)+random()*2
          : (3+random()*2+Math.sin(x/6))*Math.min(1,x/9,(span-x)/9)
      })
      banks.set(el,depths)
    }
    const nearby = strokes.filter(p=>p.y>base-52 && p.y<base+22 && p.x>left-24 && p.x<left+span+24)
    ctx.beginPath()
    ctx.moveTo(left,base)
    for (let i=0; i<count; i++) {
      const x = left+i*3
      const cap = ground ? 20+7*Math.sin(x/80)+4*Math.cos(x/38) : 6*Math.min(1,i/3,(count-i)/3)
      let depth = depths[i]
      for (const p of nearby) {
        const dx = x-p.x
        if (Math.abs(dx)>22 || p.y<base-depth-(ground ? 32 : 19) || depth<0.3) continue
        const removed = depth*(1-(dx/22)**2)
        depth -= removed
        for (let j=0; moving && j<removed/2 && spray.length<450; j++) {
          spray.push({x,y:base-depth-random()*removed,vx:dx*4+random()*100-50,
            vy:-30-random()*105,radius:0.5+random()*1.3,life:1})
        }
      }
      depths[i] = depth + Math.max(0,cap-depth)*dt*0.055
      ctx.lineTo(x,base-depth)
    }
    ctx.lineTo(left+span,base)
    ctx.fill()
  }

  function dot(p:Particle) {
    ctx.globalAlpha = p.life
    ctx.beginPath()
    ctx.arc(p.x,p.y,p.radius,0,Math.PI*2)
    ctx.fill()
  }
  function redraw() {
    if (!frame) frame = requestAnimationFrame(draw)
  }
  function draw(now:number) {
    frame = 0
    if (moving) redraw()
    if (moving && now-last<1000/45) return
    const dt = moving ? Math.min(0.06,(now-last)/1000) : 0
    last = now
    ctx.clearRect(0,0,width,height)
    const dark = document.documentElement.classList.contains('dark')
    const ice = dark ? '#f8fcff' : '#94bce1'
    ctx.fillStyle = ice
    for (const f of flakes) {
      f.y += f.vy*dt
      f.x = (f.x+dt*(6+12*Math.sin(now/1600+f.vx))+width)%width
      if (f.y>height) { f.y=-3; f.x=random()*width }
      dot(f)
    }
    ctx.globalAlpha = 1
    const shade = ctx.createLinearGradient(0,height-32,0,height)
    shade.addColorStop(0,ice)
    shade.addColorStop(1,dark?'#8595a6':'#d8edff')
    ctx.fillStyle = shade
    bank(canvas,0,height,width,dt)
    ctx.fillStyle = ice
    for (const el of document.querySelectorAll('.shortcuts a, .networks a, .signature div > a, .mobile-menu button')) {
      const rect = el.getBoundingClientRect()
      if (rect.width && rect.top>=0 && rect.top<height) bank(el,rect.left+4,rect.top+1,rect.width-8,dt)
    }
    strokes.length = 0
    for (let i=spray.length-1; i>=0; i--) {
      const p = spray[i]
      p.x += p.vx*dt
      p.vy += 510*dt
      p.y += p.vy*dt
      p.life -= dt*1.35
      if (p.life<=0 || p.y>height) spray.splice(i,1)
      else dot(p)
    }
  }
  resize()
  redraw()
  if (!moving) window.addEventListener('scroll',redraw,{passive:true})
  window.addEventListener('resize',resize)
  window.addEventListener('pointermove',brush,{passive:true})
  window.addEventListener('pointerdown',brush,{passive:true})
  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll',redraw)
    window.removeEventListener('resize',resize)
    window.removeEventListener('pointermove',brush)
    window.removeEventListener('pointerdown',brush)
    ctx.clearRect(0,0,width,height)
  }
}

export function Snow({theme}:{theme:string}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [motion] = useState(()=>matchMedia('(prefers-reduced-motion: reduce)'))
  const [moving,setMoving] = useState(()=>{
    const saved = localStorage.getItem('snow-motion')
    return saved === null ? !motion.matches : saved === 'on'
  })
  useEffect(()=>{
    function followSystem() {
      localStorage.removeItem('snow-motion')
      setMoving(!motion.matches)
    }
    motion.addEventListener('change',followSystem)
    return ()=>motion.removeEventListener('change',followSystem)
  },[motion])
  useEffect(()=>{
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (canvas && ctx) return snowfall(canvas,ctx,moving)
  },[moving,theme])
  const label = moving ? 'Pause snowfall' : 'Start snowfall'
  return <>
    <button type="button" title={label} aria-label={label} onClick={()=>{
      localStorage.setItem('snow-motion',moving?'off':'on')
      setMoving(!moving)
    }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={moving?'#9edaff':'currentColor'} strokeWidth="1.7" strokeLinecap="round">
        {[0,60,120].map(angle=><path key={angle} transform={'rotate('+angle+' 12 12)'} d="M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3"/>)}
      </svg>
    </button>
    {createPortal(<canvas ref={ref} aria-hidden="true" style={{position:'fixed', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:46}}/>, document.body)}
  </>
}
