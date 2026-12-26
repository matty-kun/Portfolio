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
  return <section id="Certificates"><h2>Certificates</h2>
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
      <img width="56" height="56" alt={name} src={'https://github.githubassets.com/assets/'+slug+'-'+id+'.png'}/>
      {slug==='pull-shark'&&<small>×3</small>}
    </a>)}</div>
}

const books=[
  ['Atomic Habits','James Clear','#eee4cf','#815421',206],
  ['Shoe Dog','Phil Knight','#15191d','#ff6538',230],
  ['Never Split the Difference','Chris Voss with Tahl Raz','#ffcf20','#131313',222],
  ['Rich Dad Poor Dad','Robert T. Kiyosaki','#573578','#ffda50',202],
  ['The 80/20 Principle','Richard Koch','#db4330','#fff',216],
  ['The Art of War','Sun Tzu','#761d1e','#ffe5a2',186],
  ['12 Rules for Life','Jordan B. Peterson','#f4f0e5','#282522',239],
  ['Be a People Person','John C. Maxwell','#174875','#fff',204],
  ['Think Like a Programmer','V. Anton Spraul','#f0ad3d','#181818',232],
  ['Holy Bible','King James Version','#231d1b','#edcc85',221]
] as const

export function Bookshelf(){
  const [selected,set]=useState(-1)
  return <section id="Bookshelf" aria-label="Bookshelf"><div>
    {books.map(([title,author,backgroundColor,color,height],i)=>
      <button key={title} style={{backgroundColor,color,height}} aria-pressed={selected===i}
        aria-label={title+' — '+author} onClick={e=>{
          set(selected===i?-1:i)
          const row=e.currentTarget.parentElement!
          row.scrollLeft=e.currentTarget.offsetLeft-row.clientWidth/2+75
        }}>
        <b>{title}</b><small>{author}</small>
      </button>)}
  </div></section>
}

// Vercel production chart. The rolling week includes two partial calendar days.
const period='Dec 19–26, 2026'
const views=31
const daily=[0,0,1,9,3,0,1,1].map((count,i)=>({
  date:'Dec '+(19+i), count, x:i*86, y:100-count*10
}))
const last=daily[daily.length-1]
const points=daily.map(({x,y})=>x+','+y)

export function Visitors(){
  return <section id="Visitors"><h2>Visitors</h2>
    <div className="metrics"><span>Visitors<b>15</b></span><span>{last.date}, 2026<b>{last.count}</b></span><span>Total views · 7d<b>{views}</b></span></div>
    <figure>
      <figcaption>Visitors · {period}<small>Snapshot · Dec 19, 11 AM to Dec 26, 11:59 AM PHT</small></figcaption>
      <svg viewBox="-6 0 614 112" role="img" aria-label={daily.map(d=>d.date+' visitors: '+d.count).join(', ')}>
        <defs><pattern id="grain" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#448cff"/></pattern></defs>
        <polygon points={points.join(' ')+' 602,100 0,100'} fill="url(#grain)" opacity=".6"/>
        <polyline points={points.slice(0,-1).join(' ')} fill="none" stroke="#579aff" strokeWidth="2.5"/>
        <polyline points={points.slice(-2).join(' ')} fill="none" stroke="#579aff" strokeWidth="2.5" strokeDasharray="5 5"/>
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
    <div>{home&&<a href="#Visitors">{views} views · {period}</a>}
      <span>{data.socials?.map(s=><a key={s.platform} aria-label={s.platform} href={s.link}>{getSocialIcon(s.platform)}</a>)}</span>
      <a href={'mailto:'+data.email}>Email me ↗</a>
    </div>
    <div><a href="https://cal.com/matthewvargas">Schedule a call ↗</a></div>
    <div>Inspired by <a href="https://akoder.xyz">Akoder</a><a href="https://sumandey.in">Suman Dey</a><a href="https://github.com/matty-kun/Portfolio">Source ↗</a></div>
    <time dateTime="2026-12-26">Last updated Dec 26, 2026</time>
    <div aria-hidden className="horizon"><i/></div>
  </footer>
}


