import {useLayoutEffect,useRef,useState} from 'react'
import {flushSync} from 'react-dom'

export function useTheme(){
  const [theme,setTheme]=useState(()=>localStorage.getItem('theme')==='light'?'light':'dark')
  const active=useRef<ViewTransition|null>(null)

  useLayoutEffect(()=>{
    document.documentElement.classList.toggle('dark',theme==='dark')
    localStorage.setItem('theme',theme)
  },[theme])

  function toggleTheme(){
    const next=theme==='dark'?'light':'dark'
    const root=document.documentElement
    active.current?.skipTransition()
    if(!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches){
      setTheme(next)
      return
    }
    root.dataset.themeReveal=next
    try {
      const transition=document.startViewTransition(()=>flushSync(()=>setTheme(next)))
      active.current=transition
      transition.ready.catch(()=>{})
      const clear=()=>{
        if(active.current!==transition) return
        delete root.dataset.themeReveal
        active.current=null
      }
      transition.finished.then(clear,clear)
    } catch {
      delete root.dataset.themeReveal
      setTheme(next)
    }
  }
  return {theme,toggleTheme}
}
