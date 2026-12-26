import { Snow } from './Snow'
import {playTap,playSwitch} from '../utils/playTap'
import { useEffect, useRef, useState } from 'react'
import {Source} from './GithubActivity'

const sections = ['Top','Experience','Work','Education','Socials','Stack','Contact','Activity','Certificates','Bookshelf','Visitors']

const sectionIcons: Record<string,string> = {
  Top:'M3 11l9-8 9 8v10h-6v-7H9v7H3z',
  Experience:'M3 7h18v13H3z M8 7V4h8v3 M3 12h18 M12 11v3',
  Work:'M2 6h8l2 3h10l-2 11H4z',
  Education:'M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v8',
  Socials:'M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M8 11l8-5 M8 13l8 5',
  Stack:'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',
  Contact:'M2 5h20v14H2z M2 6l10 8 10-8',
  Activity:'M2 12h5l3-9 4 18 3-9h5',
  Certificates:'M18 9a6 6 0 1 1-12 0 6 6 0 1 1 12 0 M8 14l-1 8 5-3 5 3-1-8',
  Bookshelf:'M3 4h4v16H3z M7 6h4v14H7z M13 6l4-1 5 14-4 1z',
  Visitors:'M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M3 21a8 6 0 0 1 16 0 M18 4q6 4 0 7 M19 15q3 1 3 5'
}

function Wave({theme}:{theme:string}) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0, last = -100
    const bar=canvas.nextElementSibling as HTMLElement
    const mark=bar.querySelector<HTMLElement>('.monogram')!
    function draw(ms:number) {
      if (!motion.matches) frame = requestAnimationFrame(draw)
      if (ms-last < 60 || document.hidden) return
      last = ms
      const t = ms / 2200
      const bounds=canvas.getBoundingClientRect()
      const logo=mark.getBoundingClientRect()
      const cx=logo.left+logo.width/2-bounds.left
      const cy=logo.top+logo.height/2-bounds.top
      const radius=Math.min(13,logo.width*.36+1.5)
      ctx!.clearRect(0,0,768,160)
      for (let x=0;x<256;x++) {
        const u=x/256
        const edge=28+6*Math.sin(x*.061+t)+4*Math.sin(x*.12-t)+3*Math.sin(x*.35+t)+10*Math.exp(-((u-.67)**2)/.012)
        for(let y=0;y<53;y++) {
          const d=edge-y+2*Math.sin(y*.48+x*.3+t)
          const noise=Math.sin(133*x+37*y)*.5+.5
          // Carve out the wave itself, with a sparse fringe of checker cells.
          const dx=(x+.5)*bounds.width/256-cx
          const dy=(y+.5)*3*bounds.height/160-cy
          if(Math.abs(dx)<radius+3 && Math.abs(dy)<radius+3){
            const distance=Math.hypot(dx,dy)
            if(distance<radius+3*noise){
              ctx!.fillStyle=theme==='dark'?'#090a0d':'#fff'
              ctx!.fillRect(x*3,y*3,3,3)
              continue
            }
          }
          const pattern=(x+y)%2
          if(d < -noise*5 || (pattern && d < 10+noise*17) || (!pattern && d<1 && noise<.5)) continue
          const gold=(d<1 && noise>.55) || (Math.abs(u-.68)<.09 && d<6 && noise>.36)
          ctx!.fillStyle=gold?'#f3a875':pattern?'#142b4c':d<12?'#588ed2':noise>.5?'#245b9d':'#3973bd'
          ctx!.fillRect(x*3,y*3,3,3)
        }
      }
    }
    function restart(){cancelAnimationFrame(frame);last=-100;draw(0)}
    restart()
    const observer=new ResizeObserver(restart)
    observer.observe(canvas)
    if(motion.matches) window.addEventListener('scroll',restart,{passive:true})
    motion.addEventListener('change',restart)
    return ()=>{observer.disconnect();window.removeEventListener("scroll",restart);cancelAnimationFrame(frame);motion.removeEventListener('change',restart)}
  },[theme])
  return <canvas id="Top" ref={ref} width="768" height="160" aria-hidden="true"/>
}

export function Masthead({ theme,toggleTheme,home }: {
  theme:string, toggleTheme:()=>void, home:boolean
}) {
  const dialog=useRef<HTMLDialogElement>(null)
  const [query,setQuery]=useState('')
  const [active,setActive]=useState('Top')
  function open(){setQuery('');dialog.current?.showModal()}
  useEffect(()=>{
    if(!home) return
    function keys(e:KeyboardEvent){
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}
    }
    function track(){
      const current=sections.filter(id=>(document.getElementById(id)?.getBoundingClientRect().top??Infinity)<135)
      setActive(current.at(-1)??'Top')
    }
    track()
    window.addEventListener('keydown',keys)
    window.addEventListener('scroll',track,{passive:true})
    return ()=>{window.removeEventListener('keydown',keys);window.removeEventListener('scroll',track)}
  },[home])
  const links=sections.filter(s=>s.toLowerCase().includes(query.trim().toLowerCase()))
  return <>
    <Wave theme={theme}/>
    <nav className="bar" onClick={e=>{if((e.target as Element).closest("a,button")) playTap()}} aria-label="Site navigation">
      <a href={home?'#Top':'/'} aria-label="Home" className="monogram"><img src="/m.svg?v=2" width="22" height="22" alt=""/></a>
      {home ? <div className="shortcuts">{[['Work','\u{1F4BC}'],['Certificates','\u{1F3C5}'],['Contact','\u{1F4AC}']].map(([label,icon])=>
        <a key={label} href={'#'+label} aria-label={label}><span>{label}</span><i aria-hidden="true">{icon}</i></a>)}</div> : <a href="/" aria-label="Back home">&larr;</a>}
      {home && <button onClick={open} aria-label="Open command palette"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></button>}
      <Source/>
      <Snow theme={theme}/>
      <button onClick={event=>{
        event.stopPropagation()
        playSwitch(theme==="dark")
        const rect=event.currentTarget.getBoundingClientRect()
        const style=document.documentElement.style
        style.setProperty('--theme-x',rect.left+rect.width/2+'px')
        style.setProperty('--theme-y',rect.top+rect.height/2+'px')
        toggleTheme()
      }} aria-label="Toggle theme" aria-pressed={theme==='dark'}>{theme==='dark'?<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 14a9 9 0 0 1-11-11 9 9 0 1 0 11 11"/><path d="m16 3 1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/></svg>:'\u2600'}</button>
    </nav>
    {home && <>
      <nav className="ruler" aria-label="Page sections">{sections.map(s=><a key={s} href={'#'+s} aria-current={active===s?'location':undefined}><span>{s}</span></a>)}</nav>
      <div className="mobile-menu"><button onClick={open}>Menu</button><a href="#Contact" aria-label="Contact">+</a></div>
      <dialog className="jump" ref={dialog} aria-label="Navigate">
        <button onClick={()=>dialog.current?.close()} aria-label="Close">×</button>
        <input autoFocus aria-label="Find section" placeholder="Search sections..." value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&links.length){dialog.current?.close();location.hash=links[0]}}}/>
        {links.map(s=><a key={s} href={'#'+s} onClick={()=>dialog.current?.close()} style={{display:'flex',alignItems:'center',gap:12}}>
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" opacity=".78">
            <path d={sectionIcons[s]}/>
          </svg>{s}
        </a>)}
        {!links.length&&<p>No matches</p>}
      </dialog>
    </>}
  </>
}
