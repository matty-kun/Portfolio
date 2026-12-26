import {useEffect, useRef, useState} from 'react'
import {getSocialIcon} from '../utils/icons'

type Day = {date:string;count:number}
type Repo = {stargazers_count:number;fork:boolean}

function usePublicData<T>(url:string){
  const [result,setResult]=useState<T|null>()
  useEffect(()=>{
    const controller=new AbortController()
    const timeout=setTimeout(()=>controller.abort(),15000)
    let active=true
    fetch(url,{signal:controller.signal}).then(response=>{
      if(!response.ok) throw Error(String(response.status))
      return response.json()
    }).then(value=>{if(active)setResult(value)}).catch(()=>{if(active)setResult(null)})
      .finally(()=>clearTimeout(timeout))
    return ()=>{active=false;controller.abort();clearTimeout(timeout)}
  },[url])
  return result
}

export function Source(){
  const repo=usePublicData<Repo>('https://api.github.com/repos/matty-kun/Portfolio')
  return <a className="source" href="https://github.com/matty-kun/Portfolio" target="_blank" rel="noreferrer"
    aria-label={'View source on GitHub'+(repo?', '+repo.stargazers_count+' stars':'')}>
    {getSocialIcon('GitHub')}{repo && <span>{repo.stargazers_count}</span>}
  </a>
}

export function summarize(days:Day[]){
  let total=0,current=0,longest=0,active=0
  days.forEach(({count},index)=>{
    total+=count
    if(count>0){active++;current++}
    else if(index!==days.length-1)current=0
    longest=Math.max(longest,current)
  })
  return {total,current,longest,active}
}

export function GithubActivity({profile}:{profile:string}){
  const user=profile.split('/').filter(Boolean).at(-1)!
  const dialog=useRef<HTMLDialogElement>(null)
  const [today]=useState(()=>new Date().toISOString().slice(0,10))
  const calendar=usePublicData<{contributions:Day[]}>('https://github-contributions-api.jogruber.de/v4/'+user+'?y=last')
  const repos=usePublicData<Repo[]>('https://api.github.com/users/'+user+'/repos?per_page=100')
  const days=(calendar?.contributions??[]).filter(d=>d.date<=today).sort((a,b)=>a.date.localeCompare(b.date)).slice(-365)
  const stats=days.length?summarize(days):null
  const months=new Map<string,Day[]>()
  for(const day of days){
    const key=day.date.slice(0,7)
    if(!months.has(key)) months.set(key,[])
    months.get(key)!.push(day)
  }
  const labels=['Contributions','Current streak','Longest streak','Public repos','Stars']
  const values=[stats?.total,stats?.current,stats?.longest,repos?.length,repos?.reduce((n,r)=>n+r.stargazers_count,0)]
  return <div className="inset github">
    <div className="gh-title"><a target="_blank" rel="noopener noreferrer" href={profile}>{getSocialIcon('GitHub')} GitHub</a>
      <button onClick={()=>dialog.current?.showModal()}>GitHub Wrapped 2026</button>
    </div>
    <div className="metrics">{labels.map((label,i)=><div key={label}><code>{label}</code><strong>{values[i]?.toLocaleString()??'—'}</strong></div>)}</div>
    {stats?<div className="months" tabIndex={0} aria-label="GitHub contribution calendar">
      {Array.from(months,([key,group])=><div key={key}>
        <code>{new Date(group[0].date).toLocaleString('en',{month:'short',timeZone:'UTC'})}</code>
        <div className="days">{group.map(({date,count},i)=><span key={date} title={date+': '+count+' contributions'}
          style={{gridRowStart:i===0?new Date(date).getUTCDay()+1:undefined}}
          data-level={count===0?0:count<4?1:count<8?2:count<13?3:4}>{count||''}</span>)}</div>
      </div>)}
    </div>:<a target="_blank" rel="noopener noreferrer" href={profile}>{calendar===undefined?'Loading contributions…':'View contributions on GitHub ↗'}</a>}
    <dialog className="jump wrap" ref={dialog} aria-label="GitHub year wrap">
      <button onClick={()=>dialog.current?.close()} aria-label="Close year wrap">×</button>
      <a href="/wrapped-2026.png" target="_blank" rel="noreferrer">
        <img src="/wrapped-2026.png" alt="Git Wrapped 2026 for matty-kun. Top 2%, 1,829 commits, 12-day streak, 147 active days. Best month November, best day Friday. TypeScript 92%, CSS 4%, C++ 3%, JavaScript 1%. Elite Class."/>
      </a>
    </dialog>
  </div>
}
