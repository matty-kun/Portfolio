import {useRef,useEffect} from 'react'

export function useGalleryScroll(hasGallery:boolean) {
  const galleryRef=useRef<HTMLDivElement>(null)

  function scrollGallery(direction:'left'|'right') {
    const row=galleryRef.current
    if(!row?.firstElementChild) return
    const step=row.firstElementChild.getBoundingClientRect().width
    if(!step) return
    const current=Math.round(row.scrollLeft/step)
    const last=Math.round((row.scrollWidth-row.clientWidth)/step)
    const next=(current+(direction==='left'?-1:1)+last+1)%(last+1)
    row.scrollTo({left:next*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }

  useEffect(()=>{
    if(!hasGallery || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer=setInterval(()=>{
      const row=galleryRef.current
      if(!document.hidden && row && !row.parentElement?.matches(':hover,:focus-within')) scrollGallery('right')
    },4500)
    return ()=>clearInterval(timer)
  },[hasGallery])
  return {galleryRef,scrollGallery}
}
