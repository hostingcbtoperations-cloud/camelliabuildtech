/** The crane hook from the home page. */
export default function Hook() {
  return (
    <svg aria-hidden="true" className="block h-auto w-full" width="100" height="310" viewBox="0 0 100 310" fill="none" overflow="visible">
      <defs>
      <pattern id="cable-pattern-locations" width="8" height="12" patternUnits="userSpaceOnUse">
      <rect width="8" height="12" fill="#0284c7"/>
      <line x1="-2" y1="3" x2="10" y2="11" stroke="#7dd3fc" strokeWidth="3" strokeLinecap="square"/>
      <line x1="-2" y1="-3" x2="10" y2="5" stroke="#ffffff" strokeWidth="1.6"/>
      <line x1="0" y1="0" x2="0" y2="12" stroke="#0369a1" strokeWidth="1"/>
      <line x1="8" y1="0" x2="8" y2="12" stroke="#0369a1" strokeWidth="1"/>
      </pattern>
      <pattern id="hazard-stripes-locations" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="14" height="14" fill="#38bdf8"/>
      <rect x="0" y="0" width="7" height="14" fill="#ffffff"/>
      </pattern>
      <filter id="crane-shadow-locations" x="-25%" y="-10%" width="150%" height="130%" filterUnits="userSpaceOnUse">
      <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#0369a1" floodOpacity="0.25"/>
      </filter>
      </defs>
      <g filter="url(#crane-shadow-locations)">
      <rect x="46.5" y="0" width="7" height="147" fill="url(#cable-pattern-locations)" stroke="#0369a1" strokeWidth="0.8"/>
      <rect x="43.5" y="139" width="13" height="8" rx="2.5" fill="#0284c7" stroke="#0369a1" strokeWidth="1.8"/>
      <path d="M 45 218 L 55 218 C 55 226 56 231 59 235 C 63 240 66 247 65 255 C 63 264 55 272 45 272 C 34 272 26 262 26 252 C 26 244 31 237 35 237 C 38 237 39 242 37 246 C 34 252 38 260 45 260 C 51 260 54 254 54 246 C 54 238 49 232 45 227 Z" fill="#7dd3fc" stroke="#0ea5e9" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M 63 244 C 65 251 63 261 57 266 C 51 270 45 270 39 267" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" fill="none"/>
      <path d="M 29 250 C 28 243 32 238 35 238" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" fill="none"/>
      <rect x="43.5" y="200" width="13" height="20" rx="3" fill="#0284c7" stroke="#0369a1" strokeWidth="1.8"/>
      <line x1="44.5" y1="211" x2="55.5" y2="211" stroke="#0369a1" strokeOpacity="0.5" strokeWidth="1.4"/>
      <path d="M 22 145 L 78 145 A 6 6 0 0 1 84 151 L 84 165 L 73 199 A 6 6 0 0 1 67 205 L 33 205 A 6 6 0 0 1 27 199 L 16 165 L 16 151 A 6 6 0 0 1 22 145 Z" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2.8" strokeLinejoin="round"/>
      <g>
      <circle cx="23" cy="154" r="2.4" fill="#0369a1"/>
      <circle cx="22.2" cy="153.2" r="0.9" fill="#e0f2fe"/>
      </g>
      <g>
      <circle cx="77" cy="154" r="2.4" fill="#0369a1"/>
      <circle cx="76.2" cy="153.2" r="0.9" fill="#e0f2fe"/>
      </g>
      <g>
      <circle cx="33.5" cy="196.5" r="2.4" fill="#0369a1"/>
      <circle cx="32.7" cy="195.7" r="0.9" fill="#e0f2fe"/>
      </g>
      <g>
      <circle cx="66.5" cy="196.5" r="2.4" fill="#0369a1"/>
      <circle cx="65.7" cy="195.7" r="0.9" fill="#e0f2fe"/>
      </g>
      <rect x="23" y="159" width="54" height="17" rx="3.5" fill="url(#hazard-stripes-locations)" stroke="#0369a1" strokeWidth="2"/>
      <circle cx="50" cy="187" r="12" fill="#0369a1"/>
      <circle cx="50" cy="187" r="9.2" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.2"/>
      <circle cx="50" cy="187" r="4.8" fill="#0369a1"/>
      <circle cx="48.5" cy="185.5" r="1.4" fill="#e0f2fe"/>
      </g>
      </svg>
  );
}
