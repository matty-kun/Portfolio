import {Sticker} from './Sticker'
import {GithubActivity} from './GithubActivity'
import type { Resume } from '../domain/entities/Resume'
import { useState, type RefObject } from 'react'
import { getSocialIcon } from '../utils/icons'
import portrait from '../assets/profile_suit.jpg'
import { useProfileImage } from '../hooks/useProfileImage'

interface Props {
  resumeData: Resume
  expandedProjects: Set<number>
  onToggleProject: (index:number)=>void
  onNavigate: (page:'projects'|'certificates')=>void
  onSelectCert:(index:number)=>void
  galleryRef:RefObject<HTMLDivElement|null>
  scrollGallery:(dir:'left'|'right')=>void
  setIsProjectModalOpen:(v:boolean)=>void
}

function Tags({items}:{items:string[]}){
  return <div className="tags">{items.map(item=><span key={item}><small>{item.slice(0,2).toUpperCase()}</small>{item}</span>)}</div>
}

export function HomePage({resumeData:data,expandedProjects,onToggleProject,onNavigate,onSelectCert,galleryRef,scrollGallery,setIsProjectModalOpen}:Props){
  const image=useProfileImage()
  const [hour]=useState(()=>new Date().getHours())
  const school=data.experience?.[0]
  const socials=[...(data.socials??[]),{platform:'Email',link:'mailto:'+data.email},{platform:'Calendar',link:'https://cal.com/matthewvargas'}]
  return <div className="folio">
    <section id="Experience">
      <h2>Experience</h2>
      <div className="inset">
        <div className="org">
          <b className="tile alpha">A</b>
          <div><a href={data.linkedin}>Alphaexplora Information Technology Services</a>
            <strong>Intern</strong><time>Event management &middot; Backend development</time>
          </div>
        </div>
        <ul>
          <li>Reviewed the backend of an event management platform, tested existing features, and fixed issues in the application logic.</li>
          <li>Worked on the database design for a microservice that handles tickets and bookings.</li>
        </ul>
        <Tags items={['Express','Backend development','Database design','Microservices','Quality assurance']}/>
      </div>
    </section>
    <section id="Work">
      <h2>Work</h2>
      <div className="inset">
        <div className="folder"><Sticker kind="folder"/> <em>Projects</em></div>
        {data.projects.map((p,i)=><div key={p.title}>
          <div className="workline">
            <button aria-expanded={expandedProjects.has(i)} onClick={()=>onToggleProject(i)}><strong>{p.title}</strong><span>{p.shortDescription}</span><small>{expandedProjects.has(i)?'−':'↗'}</small></button>
            {p.repositoryLink && <a aria-label={p.title+' GitHub'} href={p.repositoryLink}>{getSocialIcon('GitHub')}</a>}
            {p.websiteName && <a aria-label={'Visit '+p.title} href={p.websiteName.startsWith('http')?p.websiteName:'https://'+p.websiteName}>↗</a>}
            {p.videoLink && <a aria-label={'Watch '+p.title} href={p.videoLink}>▷</a>}
          </div>
          {expandedProjects.has(i)&&<p className="detail">{p.description}</p>}
        </div>)}
        <button className="more" onClick={()=>onNavigate('projects')}>All projects →</button>
      </div>
    </section>
    <section id="Education">
      <h2>Education</h2>
      <div className="inset">
        <div className="org"><img src="/ndmc.jpg" alt="NDMC seal" width="40" height="40" className="seal"/>
        <div><strong>{school?.company}</strong>{school?.role}<time>{school?.year} · Midsayap, Philippines</time></div></div>
        <h3>Relevant coursework</h3>
        <Tags items={['Computer Architecture','Automata','Computer Networks','Advanced Databases','Systems Integration','Graphics and Visualization']}/>
      </div>
    </section>
    <section id="Socials">
      <h2>Socials</h2>
      <div className="networks">{socials.map(s=><a key={s.platform} href={s.link}>
        <i>{s.platform==='Calendar'?'▦':s.platform==='Email'?'✉':getSocialIcon(s.platform)}</i>
        <div><strong>{s.platform}</strong><code>{s.platform==='Email'?data.email:'@'+s.link.split('/').filter(Boolean).at(-1)}</code></div>
      </a>)}</div>
    </section>
    <section id="Stack">
      <h2>Stack</h2>
      {data.skillCategories.map((c,i)=><div key={c.title} className="stackline"><strong><code>0{i+1}</code> {c.title}</strong><Tags items={c.skills}/></div>)}
    </section>
    <section id="Contact"><div className="mascots">
      <img className="face" src={image.isHoveredProfile?image.avatarUrl:portrait} alt={data.name} onClick={image.handleProfileClick} onMouseEnter={image.handleMouseEnter} onMouseLeave={image.handleMouseLeave}/>
      <span className="star" aria-hidden="true">&#9733;</span></div>
      <h2>Good {hour<12?'morning':hour<18?'afternoon':'evening'} !</h2>
      <ul>
        <li><strong>I&rsquo;m Matt, a computer science student</strong> <Sticker kind="window"/> at Notre Dame of Midsayap College. I build web and mobile apps for my community.</li>
        <li><strong>I lead CODAX Community</strong> <Sticker kind="book"/> where students explore tech careers and learn from other developers.</li>
        <li><strong>I&rsquo;m working on FarePay</strong> <Sticker kind="plane"/> to help commuters in Midsayap check their fares, even without mobile data.</li>
      </ul>
      <button className="more" onClick={()=>setIsProjectModalOpen(true)}>Start a project ↗</button> <a className="more" href="https://cal.com/matthewvargas">Schedule a call ↗</a>
    </section>
    <section id="Activity">
      <h2>Activity</h2><GithubActivity profile={data.github}/>
      <div className="inset">
        
        <div className="gallery-wrapper">
          <button className="gallery-arrow left" onClick={()=>scrollGallery('left')} aria-label="Previous photos">←</button>
          <div className="gallery-container" ref={galleryRef}>{data.gallery?.map((src,i)=><img key={src} className="gallery-img" loading="lazy" src={src} alt={'Gallery '+(i+1)}/>)}</div>
          <button className="gallery-arrow right" onClick={()=>scrollGallery('right')} aria-label="Next photos">→</button>
        </div>
      </div>
    </section>
    <section id="Certificates">
      <h2>Certificates</h2>
      {data.extras.map((c,i)=><button key={c.title} className="certline" onClick={()=>{onSelectCert(i);onNavigate('certificates')}}>{c.title}<span>↗</span></button>)}
    </section>
  </div>
}
