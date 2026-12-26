import { getSocialIcon } from '../utils/icons'
import type { Project } from '../domain/entities/Resume'
import { Sticker } from './Sticker'

function ProjectRow({project}: {project: Project}) {
  const {title, shortDescription, subtitle, repositoryLink, websiteName, videoLink} = project
  const liveUrl = websiteName && (websiteName.startsWith('http') ? websiteName : 'https://' + websiteName)
  return <div className="workline">
    <div className="work-summary">
      <strong>{title}</strong>
      <span>{shortDescription || subtitle}</span>
    </div>
    {repositoryLink && <a target="_blank" rel="noopener noreferrer" aria-label={title+' GitHub'} href={repositoryLink}>{getSocialIcon('GitHub')}</a>}
    {liveUrl && <a target="_blank" rel="noopener noreferrer" aria-label={'Visit '+title} href={liveUrl}>&#8599;</a>}
    {videoLink && <a target="_blank" rel="noopener noreferrer" aria-label={'Watch '+title} href={videoLink}>&#9655;</a>}
  </div>
}

export function ProjectTimeline({projects}: {projects: Project[]}) {
  const entries=projects.map(project=>({project,date:project.firstCommit??project.documented??''}))
    .sort((a,b)=>b.date.localeCompare(a.date))
  const years=[...new Set(entries.map(entry=>entry.date.slice(0,4)))]
  return <div className="timeline-years">
    {years.map(year=><div key={year}>
      <h3 className="folder"><Sticker kind="folder"/> <em>{year||'Year unverified'}</em></h3>
      {entries.filter(e=>e.date.slice(0,4)===year).map(({project,date})=>
        <div className="dated-project" key={project.title}>
          {date && <time dateTime={date} title={project.firstCommit?date:"First listed in portfolio on "+date}>{new Date(date).toLocaleDateString('en-GB',{month:'short',day:'2-digit',timeZone:'UTC'})}</time>}
          <div><ProjectRow project={project}/>
            {!project.firstCommit && project.documented && <p className="timeline-note">Date first listed in this portfolio.</p>}
          </div>
        </div>)}
    </div>)}
  </div>
}
