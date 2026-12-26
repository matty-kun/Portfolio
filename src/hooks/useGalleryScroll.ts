import {useEffect,useRef,useState} from 'react'

export function useGalleryScroll(count:number) {
  const galleryRef=useRef<HTMLDivElement>(null)
  const pending=useRef(0)
  const [paused,setPaused]=useState(()=>typeof matchMedia!=='undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches)

  function scrollGallery(direction:'left'|'right') {
    const row=galleryRef.current
    if(!row?.firstElementChild) return
    const step=row.firstElementChild.getBoundingClientRect().width
    pending.current+=direction==='left'?-step:step
  }

  useEffect(()=>{
    const row=galleryRef.current
    if(!row || count<2) return
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    let frame=0, previous=0, position=row.scrollLeft, lastWritten=position
    let touching=false
    const hold=()=>{touching=true;pending.current=0}
    const release=()=>{touching=false}
    const preference=()=>setPaused(reduced.matches)
    function tick(now:number){
      frame=requestAnimationFrame(tick)
      const dt=Math.min(now-previous,50)/1000
      previous=now
      if(!row || touching || document.hidden) return
      const cycle=row.scrollWidth/2
      if(!cycle) return
      // Follow a manual swipe without losing fractional pixels to scrollLeft rounding.
      if(row.scrollLeft!==lastWritten) position=row.scrollLeft
      if(pending.current){
        const delta=reduced.matches || Math.abs(pending.current)<0.5
          ? pending.current : pending.current*(1-Math.exp(-12*dt))
        position+=delta
        pending.current-=delta
      }else if(!paused) position+=34*dt
      position=(position%cycle+cycle)%cycle
      row.scrollLeft=position
      lastWritten=row.scrollLeft
    }
    row.addEventListener('touchstart',hold,{passive:true})
    row.addEventListener('touchend',release)
    row.addEventListener('touchcancel',release)
    reduced.addEventListener('change',preference)
    frame=requestAnimationFrame(tick)
    return ()=>{
      cancelAnimationFrame(frame)
      row.removeEventListener('touchstart',hold)
      row.removeEventListener('touchend',release)
      row.removeEventListener('touchcancel',release)
      reduced.removeEventListener('change',preference)
    }
  },[count,paused])
  return {galleryRef,scrollGallery,paused,togglePause:()=>setPaused(value=>!value)}
}
