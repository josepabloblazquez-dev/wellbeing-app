export function PeopleArt({ ratio = 1.6, label = 'People artwork', maxWidth, focus = 'center' }:
  { ratio?: number; label?: string; maxWidth?: number | string; focus?: string }) {
  return (
    <div className="people-art" role="img" aria-label={label}
      style={{ aspectRatio: String(ratio), maxWidth: maxWidth || '100%' }}>
      <img src="/uploads/people-artwork.jpg" alt="" style={{ objectPosition: focus }} />
    </div>
  )
}

export function PeopleScene({ maxWidth = 520 }: { maxWidth?: number }) {
  return <PeopleArt ratio={1.5} maxWidth={maxWidth} label="A diverse group of community members" focus="center 48%" />
}

export function SpotPrivacy({ maxWidth = 300 }: { maxWidth?: number }) {
  return <PeopleArt ratio={1.25} maxWidth={maxWidth} label="Community members standing together" focus="center 48%" />
}

export function HowFlowArt({ maxWidth = 380 }: { maxWidth?: number }) {
  return (
    <svg role="img" aria-label="A wellbeing review journey from invitations to anonymous insight"
      viewBox="0 0 460 360" style={{ width: '100%', maxWidth, height: 'auto', display: 'block' }}>
      <defs>
        <filter id="howShadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#0e2f52" floodOpacity=".14" />
        </filter>
        <linearGradient id="howPanel" x1="80" y1="54" x2="362" y2="308" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F7F2E8" /><stop offset="1" stopColor="#DCECF8" />
        </linearGradient>
      </defs>
      <rect x="18" y="18" width="424" height="324" rx="34" fill="url(#howPanel)" />
      <path d="M73 252 C119 174 174 203 219 137 S317 68 386 126" fill="none" stroke="#0F4A43" strokeWidth="6" strokeLinecap="round" strokeDasharray="12 13" opacity=".9" />
      <path d="M382 126 l-23 -1 13 -19" fill="none" stroke="#0F4A43" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity=".9" />
      <g transform="translate(138 104)" filter="url(#howShadow)">
        <rect x="0" y="0" width="190" height="126" rx="18" fill="#16245C" />
        <rect x="15" y="17" width="160" height="88" rx="10" fill="#FFFFFF" />
        <rect x="34" y="73" width="18" height="20" rx="4" fill="#F6C45D" />
        <rect x="62" y="55" width="18" height="38" rx="4" fill="#6BAE9B" />
        <rect x="90" y="39" width="18" height="54" rx="4" fill="#2F6093" />
        <rect x="118" y="65" width="18" height="28" rx="4" fill="#E88772" />
      </g>
      <g transform="translate(48 76)" filter="url(#howShadow)">
        <rect x="0" y="0" width="118" height="78" rx="18" fill="#FFFFFF" stroke="#D8D5CA" />
        <path d="M25 28 l34 24 34 -24" fill="none" stroke="#2F6093" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 25 h74 v36 h-74z" fill="none" stroke="#2F6093" strokeWidth="5" strokeLinejoin="round" />
        <circle cx="101" cy="14" r="17" fill="#F6C45D" />
        <text x="101" y="20" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="18" fill="#16245C">1</text>
      </g>
      <g transform="translate(318 62)" filter="url(#howShadow)">
        <rect x="0" y="0" width="92" height="108" rx="22" fill="#FFFFFF" stroke="#D8D5CA" />
        <path d="M46 22 c19 8 31 9 31 9 v22 c0 27 -18 43 -31 49 c-13 -6 -31 -22 -31 -49 v-22 s12 -1 31 -9z" fill="#DBF1EB" stroke="#0F4A43" strokeWidth="5" strokeLinejoin="round" />
        <path d="M32 58 l11 11 22 -28" fill="none" stroke="#0F4A43" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="78" cy="18" r="17" fill="#E88772" />
        <text x="78" y="24" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="18" fill="#fff">3</text>
      </g>
      <g transform="translate(55 232)" filter="url(#howShadow)">
        <rect x="0" y="0" width="142" height="70" rx="18" fill="#FFFFFF" stroke="#D8D5CA" />
        <circle cx="31" cy="35" r="18" fill="#0F4A43" />
        <path d="M25 35 l5 6 11 -14" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="126" cy="17" r="17" fill="#0F4A43" />
        <text x="126" y="23" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="18" fill="#fff">5</text>
      </g>
      <g transform="translate(284 234)" filter="url(#howShadow)">
        <rect x="0" y="0" width="112" height="66" rx="18" fill="#FFFFFF" stroke="#D8D5CA" />
        <circle cx="29" cy="33" r="15" fill="#F6C45D" /><circle cx="57" cy="33" r="15" fill="#6BAE9B" /><circle cx="85" cy="33" r="15" fill="#2F6093" />
        <circle cx="97" cy="14" r="17" fill="#2F6093" />
        <text x="97" y="20" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="18" fill="#fff">4</text>
      </g>
      <g transform="translate(190 43)" filter="url(#howShadow)">
        <rect x="0" y="0" width="88" height="56" rx="16" fill="#FFFFFF" stroke="#D8D5CA" />
        <circle cx="72" cy="10" r="17" fill="#6BAE9B" />
        <text x="72" y="16" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="18" fill="#fff">2</text>
      </g>
    </svg>
  )
}
