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
  return <div className="tags">{items.map(item=><span key={item}>{item}</span>)}</div>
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
          <b className="tile">F</b>
          <div><a href="https://farepayph.vercel.app/">FarePay ↗</a><strong>Founder &amp; Software Engineer</strong>
            <time>Oct 2024 – Present · Midsayap, Cotabato</time></div>
        </div>
        <ul>
          <li>Built a fare calculator for local commuters and drivers using Midsayap’s Ordinance No. 536. It accounts for the route, baggage, and number of passengers.</li>
          <li>Added offline support so commuters can check a fare on their phones even when mobile data drops out.</li>
          <li>Connected MapTiler and OpenRouteService for route calculations, with TomTom as a fallback.</li>
        </ul>
        <Tags items={['Next.js','React','TypeScript','Tailwind CSS','Firebase','MapTiler','OpenRouteService','TomTom']}/>
      </div>
    </section>
    <section id="Work">
      <h2>Work</h2>
      <div className="inset">
        <div className="folder">🗂️ <em>Projects</em></div>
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
        <div className="org"><b className="tile school">ND</b>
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
    <section id="Contact" className="inset">
      <img className="face" src={image.isHoveredProfile?image.avatarUrl:portrait} alt={data.name} onClick={image.handleProfileClick} onMouseEnter={image.handleMouseEnter} onMouseLeave={image.handleMouseLeave}/>
      <h2>Good {hour<12?'morning':hour<18?'afternoon':'evening'}!</h2>
      <ul><li>I’m Matt, a computer science student at Notre Dame of Midsayap College.</li><li>I lead CODAX Community and build web and mobile apps for people in my community.</li></ul>
      <button className="more" onClick={()=>setIsProjectModalOpen(true)}>Start a project ↗</button> <a className="more" href="https://cal.com/matthewvargas">Schedule a call ↗</a>
    </section>
    <section id="Activity">
      <h2>Activity</h2>
      <div className="inset">
        <a href={data.github}>GitHub activity ↗</a>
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
