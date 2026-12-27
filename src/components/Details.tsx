import {useSeason} from './Snow'
import {useEffect,useState} from 'react'
import type {Resume} from '../domain/entities/Resume'
import {getSocialIcon} from '../utils/icons'

// Logo viewports in the original certificates, normalized to 540 units wide.
const credentials = [
  ['Internship Certificate of Completion','Alphaexplora Inc.',''],
  ['Philippine Startup Challenge X','DICT Region XII & DICT North Cotabato','189 9 27 27'],
  ['Programming Competition · TeknoPiyesta 2024','NDMC–PSITS','15 14 88 88'],
  ['National Programming Challenge 2025','CodeChum','222 7 23 23'],
  ['13th PSITS Regional Convention','PSITE & PSITS Region XII','277 2 33 33'],
  ['Base Build · Unlocking Developer Potential in the Web3 Ecosystem','Base Philippines','37 33 27 27'],
  ['Legacy Responsive Web Design V8','freeCodeCamp','439 297 63 63']
]

export function Credentials({items}:{items:Resume['extras']}){
  const [all,setAll]=useState(false)
  return <section id="Certificates"><MarginNote section="Certificates"/><h2>Certificates</h2>
    <div className="credentials">{items.slice(0,all?items.length:4).map(({link,title},i)=>{
      const [name,issuer,box]=credentials[i]??[title]
      const files=Array.isArray(link)?link:link?[link]:[]
      return files.map((file,page)=>{
        const label=files.length>1?name+' (Page '+(page+1)+')':name
        return <a target="_blank" rel="noopener noreferrer" className="coc" key={file} href={file} title={label}>
          <span>{file.endsWith(".pdf") ?
            <img className="alpha-logo" width="32" height="32" alt="" src="https://www.alphaexplora.com/assets/alpha-logo-white-D15IaKOq.png"/> :
            box&&<svg viewBox={box} aria-hidden><image href={files[0]} width="540" height="540" preserveAspectRatio="xMinYMin meet"/></svg>}</span>
          <div><b>{name}</b><small>{files.length>1?"Page "+(page+1)+" / "+files.length+" - ":""}{issuer}</small></div>&#8599;
        </a>
      })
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
    <a target="_blank" rel="noopener noreferrer" key={slug} title={name} href={'https://github.com/matty-kun?achievement='+slug+'&tab=achievements'}>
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
  ['The Minimalist Entrepreneur','Sahil Lavingia','0593192397','#f7efe3','#282222',257,36],
  ['Never Split the Difference','Chris Voss with Tahl Raz','0062407805','#ffcf20','#131313',269,40],
  ['Rich Dad Poor Dad','Robert T. Kiyosaki','1612680194','#573578','#ffda50',246,38],
  ['The 80/20 Principle','Richard Koch','0385491743','#06777d','#ffdc60',261,36],
  ['The Art of War','Sun Tzu','1590302257','#211817','#f5dfbb',239,32],
  ['12 Rules for Life','Jordan B. Peterson','0345816021','#faf9f5','#292724',279,48],
  ['Be a People Person','John C. Maxwell','0781448433','#0c1920','#d6d9a2',251,34],
  ['Think Like a Programmer','V. Anton Spraul','1593274246','#ffdf67','#161616',264,39],
  ['Holy Bible','King James Version','KJV026','#201f23','#e6ca8a',254,45]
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
          <img src={isbn==='KJV026'?'https://shop.biblesociety-eswatini.org/wp-content/uploads/2025/02/KJV026_holy.jpg':'https://images-na.ssl-images-amazon.com/images/P/'+isbn+'.01.L.jpg'}
            referrerPolicy="no-referrer" alt={title+' — '+author} loading="lazy"/>
        </button>
      })}
    </div></div>
  </section>
}

// Live Vercel Analytics 7-day chart with static fallback while loading.
interface DailyPoint{date:string;day:string;year:number;count:number}
interface VisitorsData{
  live:boolean
  period:string
  caption:string
  footnote:string
  visitors:number
  views:number
  daily:DailyPoint[]
}

const fallbackVisitors:VisitorsData={
  live:false,
  period:'Dec 19–26, 2026',
  caption:'Snapshot · Dec 19 to Dec 26, 2026 PHT',
  footnote:'Rolling 7-day Vercel Analytics window.',
  visitors:27,
  views:140,
  daily:[0,0,1,9,3,1,0,13].map((count,i)=>({
    date:'Dec '+(19+i), day:String(19+i), year:2026, count
  }))
}

let cachedVisitors:VisitorsData|null=null
let visitorsRequest:Promise<VisitorsData>|null=null

function fetchVisitors():Promise<VisitorsData>{
  if(!visitorsRequest){
    visitorsRequest=fetch('/api/visitors',{cache:'no-store',signal:AbortSignal.timeout(15000)})
      .then(async r=>r.ok?await r.json():null)
      .then(d=>{
        if(d?.live && Array.isArray(d.daily) && d.daily.length && Number.isFinite(d.visitors)){
          cachedVisitors=d
          return d
        }
        return fallbackVisitors
      })
      .catch(()=>fallbackVisitors)
      .finally(()=>{visitorsRequest=null})
  }
  return visitorsRequest
}

function useVisitors():VisitorsData{
  const [data,setData]=useState<VisitorsData>(()=>cachedVisitors??fallbackVisitors)
  useEffect(()=>{
    let active=true
    function refresh(){
      if(document.hidden) return
      fetchVisitors().then(d=>{if(active) setData(d)})
    }
    refresh()
    const timer=window.setInterval(refresh,60000)
    document.addEventListener('visibilitychange',refresh)
    return ()=>{
      active=false
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange',refresh)
    }
  },[])
  return data
}

export function Visitors(){
  const {period,caption,footnote,visitors,views,daily}=useVisitors()
  const max=Math.max(1,...daily.map(d=>d.count))
  const points=daily.map((d,i)=>({
    ...d,
    x:daily.length>1?Math.round((i/(daily.length-1))*602):0,
    y:Math.round(100-(d.count/max)*84)
  }))
  const last=points[points.length-1]
  const curve=points.reduce((path,point,i)=>{
    if(!i) return 'M'+point.x+' '+point.y
    const prev=points[i-1]
    const mid=(point.x+prev.x)/2
    return path+' C'+mid+' '+prev.y+' '+mid+' '+point.y+' '+point.x+' '+point.y
  },'')
  return <section id="Visitors"><h2>Visitors</h2>
    <div className="metrics"><span>Visitors<b>{visitors}</b></span><span>{last.date}, {last.year}<b>{last.count}</b></span><span>Total views · 7d<b>{views}</b></span></div>
    <figure>
      <figcaption>Visitors · {period}<small>{caption}</small></figcaption>
      <svg viewBox="-6 0 614 112" role="img" aria-label={points.map(d=>d.date+' visitors: '+d.count).join(', ')}>
        <defs><pattern id="grain" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#448cff"/></pattern></defs>
        <path d={curve+" V108 H0 Z"} fill="url(#grain)" opacity=".65"/>
        <path d={curve} fill="none" stroke="#579aff" strokeWidth="2.5"/>
        {points.map(d=><circle key={d.date} cx={d.x} cy={d.y} r={d===last?5:3} fill="#579aff"><title>{d.date+' · '+d.count}</title></circle>)}
      </svg>
      <div>{points.map(d=><span key={d.date}>{d.day}</span>)}</div>
      <small>{footnote}</small>
    </figure>
  </section>
}

export function Signature({data,home}:{data:Resume,home:boolean}){
  const {live,visitors,period}=useVisitors()
  return <footer className="signature">
    <blockquote>&ldquo;Let all your things be done with charity.&rdquo;</blockquote>
    <cite>1 Corinthians 16:14 &middot; KJV</cite>
    <p>Made with &lt;3 and lots of coffee. ☕</p>
    <div>{home&&<a href="#Visitors" className="visitor-pill"><b className="visitor-num">{visitors.toLocaleString()}</b> visitors · {live?"Last 7 days":period}</a>}
      <span>{data.socials?.map(s=><a target="_blank" rel="noopener noreferrer" key={s.platform} aria-label={s.platform} href={s.link}>{getSocialIcon(s.platform)}</a>)}</span>
      <a href={'mailto:'+data.email}>Email me ↗</a>
    </div>
    <div><a target="_blank" rel="noopener noreferrer" href="https://cal.com/matthewvargas">Schedule a call ↗</a></div>
    <div className="credits">
      <span>Inspired by
        <a target="_blank" rel="noopener noreferrer" href="https://akoder.xyz"><img src="https://akoder.xyz/favicon.svg" alt=""/>Akoder</a>
        <a target="_blank" rel="noopener noreferrer" href="https://www.sumandey.in/"><img src="https://www.sumandey.in/favicon.svg?v=2" alt=""/>Suman Dey</a>
      </span>
      <a target="_blank" rel="noopener noreferrer" href="https://github.com/matty-kun/Portfolio">{getSocialIcon('GitHub')} Source</a>
    </div>
    <time dateTime="2026-12-26">Last updated Dec 26, 2026</time>
    <SeasonalFooter/>
  </footer>
}



function SeasonalFooter(){
  const season=useSeason()
  return season==='fireworks'?<City/>:<Globe/>
}

function City(){
  const heights=[48,72,56,100,68,112,80,54,74,128,88,60,106,78,56,94,68,82,48]
  return <div className="earthrise" aria-hidden="true" style={{maskImage:'none'}}>
    <svg viewBox="0 0 760 208" shapeRendering="crispEdges">
      <defs>
        <linearGradient id="dusk" x2="0" y2="1">
          <stop stopColor="#4562cb" stopOpacity="0"/>
          <stop offset=".68" stopColor="#4261ae" stopOpacity=".55"/>
          <stop offset="1" stopColor="#ffa16b"/>
        </linearGradient>
        <pattern id="windows" width="24" height="32" patternUnits="userSpaceOnUse">
          <path fill="#486294" d="M0 0h4v4H0zM8 8h4v4H8zM16 24h4v4h-4zM0 16h4v4H0z"/>
          <path fill="#ffca80" d="M16 0h4v4h-4zM0 8h4v4H0zM8 24h4v4H8z"/>
          <path fill="#96dafa" d="M8 0h4v4H8zM16 16h4v4h-4z"/>
        </pattern>
      </defs>
      <rect width="760" height="184" fill="url(#dusk)"/>
      {Array.from({length:48},(_,i)=><rect key={i} x={(i*137)%756} y={12+(i*i*13+i)%80}
        width={i%4?2:3} height={i%4?2:3} fill={i%3?'#86b8ee':'#ffbd67'}/>)}
      <path fill="#ffe2a0" d="M594 26a21 21 0 1 0 24 30 22 22 0 0 1-24-30"/>
      {Array.from({length:38},(_,i)=>{
        const h=44+(i*47)%62
        return <rect key={i} x={20*i} y={182-h} width="20" height={h} fill="#344f82"/>
      })}
      {heights.map((h,i)=><g key={i} transform={'translate('+i*40+' '+(182-h)+')'}>
        {h>=94&&<>
          <rect x="17" y="-24" width="2" height="20" fill="#678eca"/>
          <rect x="16" y="-26" width="4" height="4" fill="#ff8666"/>
          <path fill="#203659" d="M6 0v-6h6v-6h12v6h6v6Z"/>
        </>}
        <rect width="40" height={h} fill={i%2?'#172747':'#10203c'}/>
        <rect width="36" height="2" fill="#7196cf"/>
        <rect x="4" y="6" width="28" height={h-8} fill="url(#windows)"/>
        <rect x="34" width="6" height={h} fill="#09142b"/>
      </g>)}
      <rect y="182" width="760" height="26" fill="#0a152c"/>
      {Array.from({length:116},(_,i)=><rect key={i} x={(i*83)%740} y={184+(i*7)%23}
        width={4+i%14} height="2" fill={i%4?'#659bdd':'#ffd188'} opacity={.8-(i*7)%23/32}/>)}
    </svg>
  </div>
}

function Globe(){
  return <div className="earthrise" aria-hidden="true">
    <svg viewBox="0 0 760 208" preserveAspectRatio="xMidYMax meet">
      <defs>
        <radialGradient id="sea" cx=".52" cy=".75" r=".71">
          <stop stopColor="#040816"/><stop offset=".74" stopColor="#13396b"/><stop offset="1" stopColor="#72c6ff"/>
        </radialGradient>
        <radialGradient id="land" cx=".61" cy=".14" r=".62">
          <stop stopColor="#e9f7ff"/><stop offset=".65" stopColor="#91ceff"/><stop offset="1" stopColor="#325484"/>
        </radialGradient>
        <pattern id="earthDots" width="5" height="5" patternUnits="userSpaceOnUse">
          <rect width="5" height="5" fill="white"/><circle cx="2.5" cy="2.5" r="1.55" fill="black"/>
        </pattern>
        <mask id="halftone"><rect width="760" height="208" fill="url(#earthDots)"/></mask>
        <clipPath id="planet"><circle cx="380" cy="537" r="490"/></clipPath>
      </defs>
      <g clipPath="url(#planet)" mask="url(#halftone)">
        <rect y="45" width="760" height="165" fill="url(#sea)"/>
        <path fill="url(#land)" d="M125 98 183 80 221 84 228 74 246 77 255 61 290 47 314 53 305 64 281 73 294 80 330 62 352 60 345 52 378 45 416 59 436 55 459 42 611 74 675 120 658 129 642 122 657 146 637 144 612 121 590 123 594 132 578 140 568 155 541 151 532 173 515 169 502 149 481 146 459 166 447 190 428 173 418 146 393 130 372 139 389 153 360 171 335 133 320 136 334 171 353 175 329 207 282 225 271 196 241 176 212 180 182 158 189 132 220 116 254 117 269 128 306 127 296 115 282 113 266 106 250 97 232 105 213 99 195 112 167 109 164 96Z"/>
        <path fill="#b1daff" d="m614 147 12 9-3 18-10-13zm-44 39 32 3 21 12-38-3zm-67-6 6 5-3 9-5-4zM167 79l15-8 9 15-15 3z"/>
      </g>
      <text x="170" y="45" fontSize="32">&#128752;&#65039;</text>
    </svg>
  </div>
}
