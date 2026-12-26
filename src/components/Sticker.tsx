export function Sticker({kind}:{kind:'earth'|'peace'|'screen'|'folder'|'plane'|'book'|'window'}){
  return <svg className={'sticker '+kind} viewBox="0 0 40 40" aria-hidden="true" strokeLinejoin="round" strokeWidth="1.6" stroke="#29252d">
    {kind==='earth'?<>
      <circle cx="20" cy="20" r="18" fill="#61a4d4"/>
      <path fill="#96be52" d="M5 13l7-8 10-3 4 4-4 5 6 4-2 4-7-2-4 3-6-4zm16 10 5-1 7 5-3 6-6 4-4-6-4-4zM3 19l8 3 3 7-3 3-6-6z"/>
      <path d="M8 28Q21 38 34 18Q32 34 21 36Q12 35 8 28" stroke="none" fill="#15345344"/>
    </>:kind==='peace'?<g transform="rotate(-22 20 20)" fill="#b9e76e">
      <path d="M11 23L6 8Q6 2 11 5L18 18L21 3Q25-1 27 5L25 19Q32 13 33 21L34 29Q30 40 18 37L10 32Q3 24 11 23Z"/>
      <path d="M10 22Q10 16 16 19L24 24Q26 28 19 28L14 26M26 18L24 24M31 18L29 25M21 29Q16 30 18 35" fill="none"/>
    </g>:kind==='folder'?<g transform="rotate(-8 20 20)">
      <path fill="#f6b451" d="M2 10h15l3 4h17v22H2z"/>
      <rect x="10" y="3" width="25" height="27" rx="3" fill="#fff0d0"/>
      <path d="M14 9h16M14 14h10"/>
      <path fill="#ffce77" d="M3 22h36l-3 14H2z"/>
    </g>:kind==='screen'?<>
      <rect x="9" y="30" width="22" height="7" rx="2" fill="#c7ac88"/>
      <rect x="2" y="4" width="36" height="29" rx="5" fill="#eed2ad"/>
      <rect x="7" y="8" width="26" height="19" rx="4" fill="#517e76"/>
      <path stroke="#92c0a9" d="M10 13h19M10 17h19M10 21h19"/>
      <path d="M26 30h6"/>
    </>:kind==='plane'?<path fill="#163258" stroke="#5385bc" d="M2 15L38 3 25 36l-5-12-6 6 1-9zM15 21L38 3 20 24"/>:
    <g transform="rotate(-7 20 20)"><rect x="3" y="6" width="33" height="27" rx="4" fill="#242732"/><path stroke="#8795ab" d="M7 11h3m2 0h3M7 17h21M8 22h10"/>
    {kind==='book'?<path stroke="#e67d72" strokeWidth="4" d="M24 32L38 12"/>:<circle cx="32" cy="29" r="7" fill="#3482ff"/>}</g>}
    </svg>
}
