import { createPortal } from 'react-dom'
import { useEffect, useRef, useState } from 'react'

type Particle = { x:number, y:number, vx:number, vy:number, radius:number, life:number }

function snowfall(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, reduced: boolean) {
  const flakes: (Particle & { kickX:number, kickY:number })[] = []
  const spray: Particle[] = []
  const banks = new Map<Element, number[]>()
  const radii = new WeakMap<Element, number>()
  let width = 0, height = 0, frame = 0, last = performance.now()
  const random = Math.random

  function resize() {
    width = innerWidth
    height = innerHeight
    const scale = Math.min(devicePixelRatio, 2)
    canvas.width = width * scale
    canvas.height = height * scale
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    flakes.length = 0
    for (let i = 0; i < Math.min(160, width * height / (reduced ? 32000 : 13500)); i++) {
      const radius = 0.6 + random() ** 2 * 2
      flakes.push({kickX:0,kickY:0,x:random()*width, y:random()*height, vx:random()*6,
        vy:(reduced ? 0.45 : 1)*(14+radius*18), radius, life:0.3+random()*0.6})
    }
  }

  // Sample the pointer's entire path so quick swipes also clear the drift.
  let previous: {x:number,y:number,time:number} | undefined
  const strokes: {x:number,y:number}[] = []
  function brush(e: PointerEvent) {
    const x = e.clientX, y = e.clientY
    if (e.pointerType === 'touch' && e.type === 'pointermove') return
    stroke(x,y,e.timeStamp,e.type === 'pointermove')
  }
  function stroke(x:number,y:number,time:number,drag:boolean) {
    if (previous && drag && time-previous.time < 120) {
      const dx = previous.x-x, dy = previous.y-y
      const steps = Math.ceil(Math.hypot(dx,dy)/10)
      for (let i=1; i<steps; i++) strokes.push({x:x+dx*i/steps,y:y+dy*i/steps})
    }
    strokes.push({x,y})
    previous = {x,y,time}
  }

  function touchBrush(e: TouchEvent) {
    const touch = e.touches[0]
    if (touch) stroke(touch.clientX,touch.clientY,e.timeStamp,true)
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
        for (let j=0; j<removed/(reduced ? 2 : 1.25) && spray.length<450; j++) {
          spray.push({x,y:base-depth-random()*removed,vx:dx*4+random()*100-50,
            vy:-(reduced ? 55 : 85)-random()*95,radius:0.5+random()*1.3,life:1})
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
  function render(now:number, syncOnly:boolean) {
    const dt = syncOnly ? 0 : Math.min(0.05,(now-last)/1000)
    if (!syncOnly) last = now
    ctx.clearRect(0,0,width,height)
    const dark = document.documentElement.classList.contains('dark')
    const ice = dark ? '#f8fcff' : '#94bce1'
    ctx.fillStyle = ice
    for (const f of flakes) {
      if (!syncOnly) {
        // Use one impulse per frame even when a swipe produces many samples.
        let distance = 64, dx = 0, dy = 0
        for (const p of strokes) {
          const d = Math.hypot(f.x-p.x,f.y-p.y)
          if (d < distance) {
            distance = d
            dx = f.x-p.x
            dy = f.y-p.y
          }
        }
        if (distance < 64) {
          const force = (1-distance/64)*(reduced ? 200 : 340)
          f.kickX = force*(distance > 1 ? dx/distance : Math.cos(f.vx))
          f.kickY = force*(dy/Math.max(1,distance)-0.45)
        }
        f.x += f.kickX*dt
        f.y += (f.vy+f.kickY)*dt
        f.kickX *= Math.exp(-5*dt)
        f.kickY *= Math.exp(-5*dt)
        f.x = (f.x+dt*(6+12*Math.sin(now/1600+f.vx))+width)%width
        if (f.y>height) { f.kickX=f.kickY=0; f.y=-3; f.x=random()*width }
      }
      dot(f)
    }
    ctx.globalAlpha = 1
    const bottom = document.documentElement.scrollHeight - window.scrollY
    if (bottom <= height+32) {
      const shade = ctx.createLinearGradient(0,bottom-32,0,bottom)
      shade.addColorStop(0,ice)
      shade.addColorStop(1,dark?'#8595a6':'#d8edff')
      ctx.fillStyle = shade
      bank(canvas,0,bottom,width,dt)
    }
    ctx.fillStyle = ice
    // Each label and icon has its own outline, separated by a transparent gap.
    for (const el of document.querySelectorAll('.shortcuts span, .shortcuts i, .networks a, .signature div > a, .mobile-menu button')) {
      const rect = el.getBoundingClientRect()
      if (!rect.width || rect.top < -16 || rect.top > height + 16) continue
      let cssRadius = radii.get(el)
      if (cssRadius === undefined) {
        cssRadius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0
        radii.set(el, cssRadius)
      }
      const radius = Math.min(cssRadius, rect.height/2, rect.width/2)
      const inset = Math.max(4, radius * 0.55)
      if (rect.width <= inset*2) continue
      ctx.save()
      ctx.beginPath()
      ctx.roundRect(rect.left,rect.top-4,rect.width,rect.height,radius)
      ctx.clip()
      bank(el,rect.left+inset,rect.top+2,rect.width-2*inset,dt)
      ctx.restore()
    }
    if (!syncOnly) strokes.length = 0
    for (let i=spray.length-1; i>=0; i--) {
      const p = spray[i]
      if (!syncOnly) {
        p.x += p.vx*dt
        p.vy += 510*dt
        p.y += p.vy*dt
        p.life -= dt*1.35
      }
      if (p.life<=0 || p.y>height) spray.splice(i,1)
      else dot(p)
    }
  }
  function draw(now:number) {
    frame = 0
    redraw()
    if (reduced && now-last<1000/30) return
    render(now, false)
  }
  function onScroll() {
    render(performance.now(), true)
  }
  resize()
  redraw()
  window.addEventListener('resize',resize)
  window.addEventListener('scroll',onScroll,{passive:true})
  window.addEventListener('touchmove',touchBrush,{passive:true})
  window.addEventListener('pointermove',brush,{passive:true})
  window.addEventListener('pointerdown',brush,{passive:true})
  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('resize',resize)
    window.removeEventListener('scroll',onScroll)
    window.removeEventListener('touchmove',touchBrush)
    window.removeEventListener('pointermove',brush)
    window.removeEventListener('pointerdown',brush)
    ctx.clearRect(0,0,width,height)
  }
}

// Manila is UTC+8 year-round.
function seasonAt(now:number) {
  const local = new Date(now + 8*3600000)
  // Temporary live preview before the regular December 30 launch.
  if (local.getUTCFullYear()===2026 && local.getUTCMonth()===11 && local.getUTCDate()>=27) return 'fireworks'
  const month = local.getUTCMonth()+1
  if (month===12) return local.getUTCDate()<30 ? 'snow' : 'fireworks'
  return month===1 ? 'fireworks' : 'off'
}

function fireworks(canvas:HTMLCanvasElement,ctx:CanvasRenderingContext2D,dark:boolean) {
  const colors=dark?['#ffd478','#9fdcff','#ff9fba','#bcadff']:['#bf6a07','#236dba','#ce4160','#7651bf']
  const sparks:(Particle & {color:string})[]=[]
  const rockets:{startX:number,x:number,y:number,elapsed:number,duration:number}[]=[]
  const levels=[.19,.48,.76,.34,.62]
  let frame=0,last=performance.now(),next=0,sequence=0
  function resize(){
    const scale=Math.min(2,devicePixelRatio)
    canvas.width=innerWidth*scale
    canvas.height=innerHeight*scale
    ctx.setTransform(scale,0,0,scale,0,0)
    sparks.length=0
    rockets.length=0
    next=0
  }
  function burst(x:number,y:number){
    if(sparks.length>=300)sparks.splice(0,60)
    const color=colors[Math.floor(Math.random()*colors.length)]
    for(let i=0;i<60;i++){
      const angle=i*Math.PI/30
      const speed=(i%2?128:74)*(0.8+Math.random()*.4)
      sparks.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-22,
        radius:1+Math.random(),life:1+Math.random()*.55,color:i%5?color:colors[0]})
    }
  }
  function tap(e:PointerEvent){burst(e.clientX,e.clientY)}
  function draw(now:number){
    frame=requestAnimationFrame(draw)
    if(now-last<24)return
    const dt=Math.min(.06,(now-last)/1000)
    last=now
    if(now>=next){
      const edge=.14+Math.random()*.14
      const x=innerWidth*(sequence%2?edge:1-edge)
      const y=innerHeight*levels[sequence%levels.length]
      rockets.push({startX:x+(Math.random()-.5)*innerWidth*.15,x,y,elapsed:0,
        duration:.52+.72*(1-y/innerHeight)})
      sequence++
      next=now+1350+Math.random()*550
    }
    ctx.clearRect(0,0,innerWidth,innerHeight)
    for(let i=rockets.length-1;i>=0;i--){
      const r=rockets[i]
      r.elapsed+=dt
      const t=Math.min(1,r.elapsed/r.duration)
      if(t>=1){
        burst(r.x,r.y)
        rockets.splice(i,1)
        continue
      }
      // A short, fading trail follows the rocket as it slows near its apex.
      for(let j=16;j>=0;j--){
        const u=Math.max(0,t-j*.009)
        const x=r.startX+(r.x-r.startX)*u
        const y=r.y+(innerHeight+4-r.y)*(1-u)*(1-u*.72)
        ctx.globalAlpha=(1-j/17)**2
        ctx.fillStyle=j===0&&dark?'#fff9d9':colors[0]
        const size=j===0?4:2
        ctx.fillRect(x-size/2,y-size/2,size,size)
      }
    }
    for(let i=sparks.length-1;i>=0;i--){
      const s=sparks[i]
      s.life-=dt
      if(s.life<=0){sparks.splice(i,1);continue}
      s.x+=s.vx*dt
      s.y+=s.vy*dt
      s.vy+=62*dt
      ctx.globalAlpha=Math.min(.85,s.life)
      ctx.strokeStyle=s.color
      ctx.lineWidth=s.radius
      ctx.beginPath()
      ctx.moveTo(s.x,s.y)
      ctx.lineTo(s.x-s.vx*.085*s.life,s.y-s.vy*.085*s.life)
      ctx.stroke()
    }
  }
  resize()
  frame=requestAnimationFrame(draw)
  window.addEventListener('resize',resize)
  window.addEventListener('pointerdown',tap,{passive:true})
  return ()=>{
    cancelAnimationFrame(frame)
    window.removeEventListener('resize',resize)
    window.removeEventListener('pointerdown',tap)
    ctx.clearRect(0,0,innerWidth,innerHeight)
  }
}

export function useSeason() {
  const [season,setSeason]=useState(()=>seasonAt(Date.now()))
  useEffect(()=>{
    let timer:number
    function sync(){
      clearTimeout(timer)
      const now=Date.now()
      setSeason(seasonAt(now))
      timer=window.setTimeout(sync,86400000-(now+8*3600000)%86400000)
    }
    sync()
    document.addEventListener('visibilitychange',sync)
    return ()=>{
      clearTimeout(timer)
      document.removeEventListener('visibilitychange',sync)
    }
  },[])
  return season
}

export function Snow({theme}:{theme:string}) {
  const season=useSeason()
  const ref = useRef<HTMLCanvasElement>(null)
  const [motion] = useState(()=>matchMedia('(prefers-reduced-motion: reduce)'))
  const [prefersReduced,setReduced] = useState(motion.matches)
  const reduced = prefersReduced && new URLSearchParams(location.search).get('preview')!=='fireworks'
  useEffect(()=>{
    function followSystem() {
      setReduced(motion.matches)
    }
    motion.addEventListener('change',followSystem)
    return ()=>motion.removeEventListener('change',followSystem)
  },[motion])
  useEffect(()=>{
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    if (season==='snow') return snowfall(canvas,ctx,reduced)
    if (season==='fireworks' && !reduced) return fireworks(canvas,ctx,theme==='dark')
  },[season,reduced,theme])
  if (season==='off' || (season==='fireworks' && reduced)) return null
  return createPortal(<canvas ref={ref} aria-hidden="true" style={{position:'fixed', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:46}}/>, document.body)
}
