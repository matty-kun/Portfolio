import {playTap} from '../utils/playTap'
import {useGalleryScroll} from '../hooks/useGalleryScroll'
import {MarginNote,Badges, Bookshelf, Visitors, Credentials} from './Details'
import {Sticker} from './Sticker'
import {ProjectTimeline} from './ProjectTimeline'
import {SkillIcon} from './SkillIcon'
import {GithubActivity} from './GithubActivity'
import type { Resume } from '../domain/entities/Resume'
import { useState } from 'react'
import { getSocialIcon } from '../utils/icons'

interface Props {
  resumeData: Resume
  onNavigate: (page:'projects'|'certificates')=>void
  onSelectCert:(index:number)=>void
}

function Tags({items}:{items:string[]}){
  return <div className="tags">{items.map(item=><span key={item}><SkillIcon name={item}/>{item}</span>)}</div>
}

export function HomePage({resumeData:data,onNavigate,onSelectCert}:Props){
  const photos=data.gallery??[]
  const {galleryRef,scrollGallery,paused,togglePause}=useGalleryScroll(photos.length)
  const [hour]=useState(()=>new Date().getHours())
  const school=data.experience?.[0]
  const socials=[...(data.socials??[]),{platform:'Email',link:'mailto:'+data.email},{platform:'Calendar',link:'https://cal.com/matthewvargas'}]
  return <div className="folio">
    <section id="Experience">
      <h2>Experience</h2>
      <div className="inset">
        <div className="org">
          <a target="_blank" rel="noopener noreferrer" href="https://www.alphaexplora.com/"><img className="alpha-logo" src="https://www.alphaexplora.com/assets/alpha-logo-white-D15IaKOq.png" alt="Alphaexplora" width="40" height="40"/></a>
          <div><a target="_blank" rel="noopener noreferrer" href="/certs/VARGAS_COC.pdf" title="View certificate of completion (PDF)">Alphaexplora Inc. &#8599;</a>
            <strong>Back-end Developer Intern</strong>
            <time dateTime="2026-12-03">300 hours &middot; Completed December 3, 2026</time>
          </div>
        </div>
        <ul>
          <li>Migrated the human resources information system (HRIS) from a monolithic backend to microservices.</li>
          <li>Collaborated on an event management and ticketing system and a church management system. Joined daily team standups.</li>
          <li>Mapped service call flows and created entity-relationship diagrams (ERDs).</li>
          <li>Reviewed backend logic and helped test services.</li>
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
        <Tags items={['Computer Architecture and Organization','Automata','Software Engineering','Advanced Database Lab','Systems Integration','Graphics and Visualization','Advanced Statistics']}/>
      </div>
    </section>
    <section id="Socials">
      <MarginNote section="Socials"/>
      <h2>Socials</h2>
      <div className="networks">{socials.map(s=><a key={s.platform} href={s.link} target={s.platform==="Email"?undefined:"_blank"} rel="noopener noreferrer">
        <i>{s.platform==='Calendar'?'▦':s.platform==='Email'?'✉':getSocialIcon(s.platform)}</i>
        <div><strong>{s.platform}</strong><code>{s.platform==='Email'?data.email:'@'+s.link.split('/').filter(Boolean).at(-1)?.replace(/^@/,'')}</code></div>
      </a>)}</div>
    </section>
    <section id="Stack">
      <h2>Stack</h2>
      {data.skillCategories.map((c,i)=><div key={c.title} className="stackline"><strong><code>0{i+1}</code> {c.title}</strong><Tags items={c.skills}/></div>)}
    </section>
    <section id="Contact"><div className="mascots">
      <img className="face" src="/avatar.png" alt={data.name}/>
      <svg className="happy-star" aria-hidden="true" viewBox="0 0 72 72">
        <defs><linearGradient id="sunshine" x2="0" y2="1"><stop stopColor="#fff4b3"/><stop offset="1" stopColor="#ffc04b"/></linearGradient></defs>
        <path d="M36 3 44 27 69 27 49 42 57 66 36 51 15 66 23 42 3 27 28 27Z" fill="url(#sunshine)" stroke="#bc8041" strokeWidth="1.3" strokeLinejoin="round"/>
        <path fill="#fff5" d="M36 4 36 36 28 27ZM4 27 36 36 23 42ZM36 36 49 42 57 66Z"/>
        <g fill="#402616"><ellipse cx="28" cy="36" rx="1.7" ry="2.4"/><ellipse cx="44" cy="36" rx="1.7" ry="2.4"/></g>
        <path d="M30 41q6 7 12 0" stroke="#402616" strokeWidth="1.7" strokeLinecap="round" fill="none"/>
      </svg></div>
      <h2>Good {hour<12?'morning':hour<18?'afternoon':'evening'} !</h2>
      <ul>
        <li><strong>I&rsquo;m Matt, a computer science student</strong> <Sticker kind="window"/> at Notre Dame of Midsayap College. I build web and mobile apps for my community.</li>
        <li><strong>I share the decisions, mistakes, and lessons</strong> <Sticker kind="book"/> along the way, because the process is often more useful than a polished launch announcement.</li>
        <li><strong>Right now, I&rsquo;m shipping small, useful software</strong> <Sticker kind="plane"/> and becoming a sharper product engineer with every release.</li>
      </ul>
    </section>
    <section id="Activity">
      <MarginNote section="Activity"/>
      <h2>Activity</h2><GithubActivity profile={data.github}/>
      <Badges/>
      <div className="inset">

        <div className="gallery-wrapper" role="region" aria-label="Photo carousel" onClick={e=>{if((e.target as Element).closest('button')) playTap()}}>
          <button className="gallery-arrow left" onClick={()=>scrollGallery('left')} aria-label="Previous photos">&larr;</button>
          <div className="gallery-container" ref={galleryRef}>
            {[0,1].map(copy=>photos.map((src,i)=><img key={copy+'-'+src} className="gallery-img" loading="lazy"
              src={src} aria-hidden={copy===1} alt={copy?'':'Gallery '+(i+1)}/>))}
          </div>
          <button className="gallery-arrow right" onClick={()=>scrollGallery('right')} aria-label="Next photos">&rarr;</button>
          <button className="gallery-toggle" onClick={togglePause} aria-label={paused?'Play carousel':'Pause carousel'}>{paused?'Play':'Pause'}</button>
        </div>
      </div>
    </section>
    <Credentials items={data.extras} select={i=>{onSelectCert(i);onNavigate('certificates')}}/>
    <Bookshelf/>
    <Visitors/>
  </div>
}
