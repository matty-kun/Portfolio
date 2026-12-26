import type { ReactNode } from 'react'
import type { Project } from '../domain/entities/Resume'
import { Sticker } from './Sticker'

export function ProjectTimeline({projects,renderProject}:{
  projects:Project[]
  renderProject:(project:Project,index:number)=>ReactNode
}){
  const entries=projects.map((project,index)=>({project,index,date:project.firstCommit??''}))
    .sort((a,b)=>b.date.localeCompare(a.date))
  const years=[...new Set(entries.map(entry=>entry.date.slice(0,4)))]
  return <div className="timeline-years">
    <p className="timeline-note">By first GitHub commit</p>
    {years.map(year=><div key={year}>
      <h3 className="folder"><Sticker kind="folder"/> <em>{year||'Year unverified'}</em></h3>
      {entries.filter(e=>e.date.slice(0,4)===year).map(({project,index,date})=>
        <div className="dated-project" key={project.title}>
          {date && <time dateTime={date} title={date}>{new Date(date).toLocaleDateString('en-GB',{month:'short',day:'2-digit',timeZone:'UTC'})}</time>}
          <div>{renderProject(project,index)}
            {!date && project.documented && <p className="timeline-note">First listed in this portfolio in {project.documented}.</p>}
          </div>
        </div>)}
    </div>)}
  </div>
}
