import { useEffect, useRef, useState } from 'react'
import { getSocialIcon } from '../utils/icons'

function Landscape() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx) return
    let seed = 33
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
    const sky = ctx.createLinearGradient(0, 0, 0, 69)
    ;['#081936','#17458c','#527edd','#f19e98','#ffce84'].forEach((color,i) => sky.addColorStop(i/4,color))
    ctx.fillStyle = sky
    ctx.fillRect(0,0,384,96)
    for(let i=0;i<155;i++){
      ctx.fillStyle = i%3 ? '#ffffff70' : '#fff'
      ctx.fillRect(Math.floor(random()*384), Math.floor(random()*44),1,1)
    }
    for(let y=-11;y<=11;y++){
      const w=Math.round(Math.sqrt(121-y*y))
      ctx.fillStyle='#fff4bd'
      ctx.fillRect(222-w,55+y,w*2+1,1)
    }
    for(let i=0;i<65;i++){
      const y=36+Math.floor(random()*27)
      ctx.fillStyle=y>48?'#ffdab78a':'#acaee977'
      ctx.fillRect(Math.floor(random()*384),y,Math.floor(random()*29),1)
    }
    const ridges = [
      [51,44,58,51,43,56,63,59,68,64,57,45,53,39,54,55,40],
      [52,61,55,62,57,64,71,65,69,75,64,59,64,54,61,50,49],
      [60,65,70,64,69,73,76,81,78,82,75,71,67,68,62,64,52],
      [71,72,79,81,78,85,87,89,92,87,86,82,80,75,76,70,65]
    ]
    ridges.forEach((points,i)=>{
      ctx.fillStyle=['#5862ab','#304888','#142c5a','#080f20'][i]
      for(let x=0;x<384;x++){
        const j=Math.floor(x/24)
        const y=Math.floor(points[j]+(points[j+1]-points[j])*(x%24)/24+Math.sin(x*.5+i)+random()*2)
        ctx.fillRect(x,y,1,96-y)
        if(i>=2 && random()<.24){
          const height=Math.floor(random()*(4+Math.abs(x-193)*.09)*(i===3?1:.45))
          for(let k=0;k<height;k++){
            const r=Math.floor(k*.21*(k%4===3?.5:1))
            ctx.fillRect(x-r,y-height+k,r*2+1,1)
          }
        }
      }
    })
  },[])
  return <canvas className="landscape" ref={canvas} width="384" height="96" aria-hidden="true"/>
}

export function Masthead({ github, theme, toggleTheme, home }: {
  github:string, theme:string, toggleTheme:()=>void, home:boolean
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query,setQuery]=useState('')
  const sections=['Experience','Work','Skills','About','Certificates','Connect','Gallery']
  const results=sections.filter(label=>label.toLowerCase().includes(query.trim().toLowerCase()))
  return <>
    <Landscape/>
    <nav className="dock" aria-label="Portfolio">
      <a href="/" aria-label="Home"><svg width="28" height="24" viewBox="0 0 11 9" fill="#a3d6ff"><path d="M0 9V0h2v1h1v1h1v1h1v1h1V3h1V2h1V1h1V0h2v9H9V4H8v1H7v1H6v1H5V6H4V5H3V4H2v5Z"/></svg></a>
      <a href="/projects">Work</a>
      <a href="https://cal.com/matthewvargas">Book a call ↗</a>
      {home && <button aria-label="Find a section" onClick={()=>{setQuery('');dialog.current?.showModal()}}>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
      </button>}
      <a href={github} aria-label="GitHub">{getSocialIcon('GitHub')}</a>
      <button aria-label="Toggle theme" onClick={toggleTheme}>{theme==='dark'?'☾':'☀'}</button>
    </nav>
    <dialog ref={dialog} className="jump" aria-label="Find a section">
      <button onClick={()=>dialog.current?.close()} aria-label="Close">×</button>
      <input autoFocus aria-label="Search sections" placeholder="Find a section..." value={query} onChange={e=>setQuery(e.target.value)}/>
      {results.map(label=><a key={label} href={'#'+label} onClick={()=>dialog.current?.close()}>{label}</a>)}
      {!results.length && <p>No matching sections</p>}
    </dialog>
  </>
}
