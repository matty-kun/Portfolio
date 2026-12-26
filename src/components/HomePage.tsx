import {MarginNote,Badges, Bookshelf, Visitors, Credentials} from './Details'
import {Sticker} from './Sticker'
import {ProjectTimeline} from './ProjectTimeline'
import {SkillIcon} from './SkillIcon'
import {GithubActivity} from './GithubActivity'
import type { Resume } from '../domain/entities/Resume'
import { useState, type RefObject } from 'react'
import { getSocialIcon } from '../utils/icons'

interface Props {
  resumeData: Resume
  onNavigate: (page:'projects'|'certificates')=>void
  onSelectCert:(index:number)=>void
  galleryRef:RefObject<HTMLDivElement|null>
  scrollGallery:(dir:'left'|'right')=>void
  setIsProjectModalOpen:(v:boolean)=>void
}

function Tags({items}:{items:string[]}){
  return <div className="tags">{items.map(item=><span key={item}><SkillIcon name={item}/>{item}</span>)}</div>
}

export function HomePage({resumeData:data,onNavigate,onSelectCert,galleryRef,scrollGallery,setIsProjectModalOpen}:Props){
  const [hour]=useState(()=>new Date().getHours())
  const school=data.experience?.[0]
  const socials=[...(data.socials??[]),{platform:'Email',link:'mailto:'+data.email},{platform:'Calendar',link:'https://cal.com/matthewvargas'}]
  return <div className="folio">
    <section id="Experience">
      <h2>Experience</h2>
      <div className="inset">
        <div className="org">
          <img className="alpha-logo" src="https://www.alphaexplora.com/assets/alpha-logo-white-D15IaKOq.png" alt="Alphaexplora" width="40" height="40"/>
          <div><a href={data.linkedin}>Alphaexplora Information Technology Services</a>
            <strong>Intern</strong>
          </div>
        </div>
        <ul>
          <li>Worked on multiple projects, including an event management platform and a human resources information system (HRIS).</li>
          <li>Worked on entity-relationship diagrams for the ticketing and booking microservice.</li>
          <li>Reviewed backend logic, helped with testing, and contributed to proxy work.</li>
        </ul>
        <Tags items={['Angular','Node.js','Express','Supabase','Database design','Microservices']}/>
      </div>
    </section>
    <section id="Work">
      <MarginNote section="Work"/>
      <h2>Work</h2>
      <div className="inset">
        <ProjectTimeline projects={data.projects}/>
        <button className="more" onClick={()=>onNavigate('projects')}>All projects →</button>
      </div>
    </section>
    <section id="Education">
      <MarginNote section="Education"/>
      <h2>Education</h2>
      <div className="inset">
        <div className="org"><img src="/ndmc.jpg" alt="NDMC seal" width="40" height="40" className="seal"/>
        <div><strong>{school?.company}</strong>{school?.role}<time>{school?.year} · Midsayap, Philippines</time></div></div>
        <h3>Relevant coursework</h3>
        <Tags items={['Computer Architecture and Organization','Automata','Networking 2','Advanced Database Lab','Systems Integration','Graphics and Visualization','Advanced Statistics']}/>
      </div>
    </section>
    <section id="Socials">
      <MarginNote section="Socials"/>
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
      <img className="face" src="/avatar.png" alt={data.name}/>
      <span className="star" aria-hidden="true">&#9733;</span></div>
      <h2>Good {hour<12?'morning':hour<18?'afternoon':'evening'} !</h2>
      <ul>
        <li><strong>I&rsquo;m Matt, a computer science student</strong> <Sticker kind="window"/> at Notre Dame of Midsayap College. I build web and mobile apps for my community.</li>
        <li><strong>I share the decisions, mistakes, and lessons</strong> <Sticker kind="book"/> along the way, because the process is often more useful than a polished launch announcement.</li>
        <li><strong>Right now, I&rsquo;m shipping small, useful software</strong> <Sticker kind="plane"/> and becoming a sharper product engineer with every release.</li>
      </ul>
      <button className="more" onClick={()=>setIsProjectModalOpen(true)}>Start a project ↗</button> <a className="more" href="https://cal.com/matthewvargas">Schedule a call ↗</a>
    </section>
    <section id="Activity">
      <MarginNote section="Activity"/>
      <h2>Activity</h2><GithubActivity profile={data.github}/>
      <Badges/>
      <div className="inset">

        <div className="gallery-wrapper">
          <button className="gallery-arrow left" onClick={()=>scrollGallery('left')} aria-label="Previous photos">←</button>
          <div className="gallery-container" ref={galleryRef}>{data.gallery?.map((src,i)=><img key={src} className="gallery-img" loading="lazy" src={src} alt={'Gallery '+(i+1)}/>)}</div>
          <button className="gallery-arrow right" onClick={()=>scrollGallery('right')} aria-label="Next photos">→</button>
        </div>
      </div>
    </section>
    <Credentials items={data.extras} select={i=>{onSelectCert(i);onNavigate('certificates')}}/>
    <Bookshelf/>
    <Visitors/>
  </div>
}
