import {useState} from 'react'
import type {Resume} from '../domain/entities/Resume'
import {getSocialIcon} from '../utils/icons'

// Logo viewports in the original certificates, normalized to 540 units wide.
const credentials = [
  ['Philippine Startup Challenge X','DICT Region XII & DICT North Cotabato','189 9 27 27'],
  ['Programming Competition · TeknoPiyesta 2024','NDMC–PSITS','15 14 88 88'],
  ['National Programming Challenge 2025','CodeChum','222 7 23 23'],
  ['13th PSITS Regional Convention','PSITE & PSITS Region XII','277 2 33 33'],
  ['Base Build · Unlocking Developer Potential in the Web3 Ecosystem','Base Philippines','37 33 27 27'],
  ['Legacy Responsive Web Design V8','freeCodeCamp','439 297 63 63']
]

export function Credentials({items,select}:{items:Resume['extras'],select:(i:number)=>void}){
  const [all,setAll]=useState(false)
  return <section id="Certificates"><MarginNote section="Certificates"/><h2>Certificates</h2>
    <div className="credentials">{items.slice(0,all?items.length:4).map(({link,title},i)=>{
      const [name,issuer,box]=credentials[i]??[title]
      const file=Array.isArray(link)?link[0]:link
      return <button key={title} title={name} onClick={()=>select(i)}>
        <span>{box&&<svg viewBox={box} aria-hidden><image href={file} width="540" height="540" preserveAspectRatio="xMinYMin meet"/></svg>}</span>
        <div><b>{name}</b><small>{issuer}</small></div>↗
      </button>
    })}</div>
    <button className="more" aria-expanded={all} onClick={()=>setAll(!all)}>{all?'Show fewer ↑':'View all '+items.length+' certifications ↓'}</button>
  </section>
}

const badges=[
  ['Pull Shark ×3','pull-shark','silver-0643f87ac9fd'],
  ['Quickdraw','quickdraw','default-39c6aec8ff89'],
  ['Pair Extraordinaire','pair-extraordinaire','default-579438a20e01'],
  ['YOLO','yolo','default-be0bbff04951']
]
export function Badges(){
  return <div className="badges">{badges.map(([name,slug,id])=>
    <a key={slug} title={name} href={'https://github.com/matty-kun?achievement='+slug+'&tab=achievements'}>
      <img width="56" height="56" alt="" src={'https://github.githubassets.com/assets/'+slug+'-'+id+'.png'}/>
      <span>{name}</span>
    </a>)}</div>
}

const notes={
  Work:'Things I’ve built',
  Education:'Where I study',
  Socials:'Come say hi!',
  Activity:'My days in code',
  Certificates:'Milestones along the way',
  Bookshelf:'On my bookshelf'
}

export function MarginNote({section}:{section:keyof typeof notes}){
  return <aside className="margin-note" aria-hidden="true">{notes[section]}
    <svg viewBox="0 0 95 58" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M72 4Q79 52 7 46M19 35L6 46l14 8"/>
    </svg>
  </aside>
}

const books=[
  ['Atomic Habits','James Clear','0735211299','#f7f4ea','#a5754c',250,36],
  ['Shoe Dog','Phil Knight','1501135910','#100f10','#e8ae69',260,38],
  ['Never Split the Difference','Chris Voss with Tahl Raz','0062407805','#ffcf20','#131313',269,40],
  ['Rich Dad Poor Dad','Robert T. Kiyosaki','1612680194','#573578','#ffda50',246,38],
  ['The 80/20 Principle','Richard Koch','0385491743','#06777d','#ffdc60',261,36],
  ['The Art of War','Sun Tzu','1590302257','#211817','#f5dfbb',239,32],
  ['12 Rules for Life','Jordan B. Peterson','0345816021','#faf9f5','#292724',279,48],
  ['Be a People Person','John C. Maxwell','0781448433','#0c1920','#d6d9a2',251,34],
  ['Think Like a Programmer','V. Anton Spraul','1593274246','#ffdf67','#161616',264,39],
  ['Holy Bible','King James Version','0718091736','#fffaf1','#966215',254,45]
] as const

export function Bookshelf(){
  const [selected,set]=useState(-1)
  return <section id="Bookshelf" aria-label="Bookshelf">
    <MarginNote section="Bookshelf"/>
    <div className="shelf-scroll"><div className="volumes">
      {books.map(([title,author,isbn,backgroundColor,color,height,width],i)=>{
        const open=selected===i
        return <button key={isbn} style={{height,width:open?Math.round(height*.66):width}}
          aria-pressed={open} aria-label={title+' — '+author} title={title+' — '+author}
          onClick={e=>{
            set(open?-1:i)
            const row=e.currentTarget.closest('.shelf-scroll')!
            const before=books.slice(0,i).reduce((sum,book)=>sum+book[6]+7,0)
            row.scrollTo({left:before+height*.33-row.clientWidth/2})
          }}>
          <span className="spine" style={{backgroundColor,color,width}}>
            <b>{title}</b><small>{author}</small>
          </span>
          <img src={'https://images-na.ssl-images-amazon.com/images/P/'+isbn+'.01.L.jpg'}
            referrerPolicy="no-referrer" alt={title+' — '+author} loading="lazy"/>
        </button>
      })}
    </div></div>
  </section>
}

// Vercel production chart. The rolling week includes two partial calendar days.
const period='Dec 19–26, 2026'
const views=31
const daily=[0,0,1,9,3,0,1,1].map((count,i)=>({
  date:'Dec '+(19+i), count, x:i*86, y:100-count*10
}))
const last=daily[daily.length-1]
const curve=daily.reduce((path,point,i)=>{
  if(!i) return 'M'+point.x+' '+point.y
  const prev=daily[i-1]
  const mid=(point.x+prev.x)/2
  return path+' C'+mid+' '+prev.y+' '+mid+' '+point.y+' '+point.x+' '+point.y
},'')

export function Visitors(){
  return <section id="Visitors"><h2>Visitors</h2>
    <div className="metrics"><span>Visitors<b>15</b></span><span>{last.date}, 2026<b>{last.count}</b></span><span>Total views · 7d<b>{views}</b></span></div>
    <figure>
      <figcaption>Visitors · {period}<small>Snapshot · Dec 19, 11 AM to Dec 26, 11:59 AM PHT</small></figcaption>
      <svg viewBox="-6 0 614 112" role="img" aria-label={daily.map(d=>d.date+' visitors: '+d.count).join(', ')}>
        <defs><pattern id="grain" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#448cff"/></pattern></defs>
        <path d={curve+" V108 H0 Z"} fill="url(#grain)" opacity=".65"/>
        <path d={curve} fill="none" stroke="#579aff" strokeWidth="2.5"/>
        {daily.map(d=><circle key={d.date} cx={d.x} cy={d.y} r={d===last?5:3} fill="#579aff"><title>{d.date+' · '+d.count}</title></circle>)}
      </svg>
      <div>{daily.map(d=><span key={d.date}>{d.date.slice(4)}</span>)}</div>
      <small>Dec 19 and 26 are partial days.</small>
    </figure>
  </section>
}

export function Signature({data,home}:{data:Resume,home:boolean}){
  return <footer className="signature">
    <blockquote>“Talk is cheap. Show me the code.”</blockquote>
    <cite>Linus Torvalds</cite>
    <p>Made with &lt;3 and lots of coffee. ☕</p>
    <div>{home&&<a href="#Visitors">Visitor snapshot</a>}
      <span>{data.socials?.map(s=><a key={s.platform} aria-label={s.platform} href={s.link}>{getSocialIcon(s.platform)}</a>)}</span>
      <a href={'mailto:'+data.email}>Email me ↗</a>
    </div>
    <div><a href="https://cal.com/matthewvargas">Schedule a call ↗</a></div>
    <div>Inspired by <a href="https://akoder.xyz">Akoder</a><a href="https://sumandey.in">Suman Dey</a><a href="https://github.com/matty-kun/Portfolio">Source ↗</a></div>
    <time dateTime="2026-12-26">Last updated Dec 26, 2026</time>
    <div aria-hidden className="horizon"><i/></div>
  </footer>
}


