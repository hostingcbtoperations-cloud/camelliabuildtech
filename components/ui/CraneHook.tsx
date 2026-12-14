/** Crane hook SVG — har jagah alag `id` do (SVG pattern/filter ids unique honi chahiye)
 *  Poora BLUE (dark navy hata diya). Overlap fix: hook -> shank -> block ke order me
 *  draw hota hai, isliye jodon pe koi alag rang ki patti / line nahi dikhti. */

/* Saare rang ek jagah — sirf blue shades */
const C = {
  line: "#0369a1", // outline (pehle dark navy #071b30 tha)
  block: "#0ea5e9", // upar wala block
  body: "#0284c7", // hook, shank, connector
  mid: "#38bdf8", // sheave andar / stripes
  light: "#7dd3fc", // hook ki chamak
  shine: "#e0f2fe", // chhoti highlight
};

/* SIRF HOOK ke rang — dark background pe saaf dikhe isliye LIGHT blue */
const HOOK = {
  fill: "#7dd3fc", // hook ka rang (light sky blue)
  line: "#0ea5e9", // hook ki outline
  glow: "#ffffff", // hook ki chamak (white)
};

export default function CraneHook({ id }: { id: string }) {
  const cable = `cable-pattern-${id}`;
  const hazard = `hazard-stripes-${id}`;
  const shadow = `crane-shadow-${id}`;
  const bolts: [number, number][] = [
    [23, 154],
    [77, 154],
    [33.5, 196.5],
    [66.5, 196.5],
  ];

  return (
    <svg
      aria-hidden="true"
      className="block h-auto w-full"
      width="100"
      height="310"
      viewBox="0 0 100 310"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
    >
      <defs>
        <pattern id={cable} width="8" height="12" patternUnits="userSpaceOnUse">
          <rect width="8" height="12" fill={C.body} />
          <line x1="-2" y1="3" x2="10" y2="11" stroke={C.light} strokeWidth="3" strokeLinecap="square" />
          <line x1="-2" y1="-3" x2="10" y2="5" stroke="#ffffff" strokeWidth="1.6" />
          <line x1="0" y1="0" x2="0" y2="12" stroke={C.line} strokeWidth="1" />
          <line x1="8" y1="0" x2="8" y2="12" stroke={C.line} strokeWidth="1" />
        </pattern>
        <pattern id={hazard} width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="14" height="14" fill={C.mid} />
          <rect x="0" y="0" width="7" height="14" fill="#ffffff" />
        </pattern>
        <filter id={shadow} x="-25%" y="-10%" width="150%" height="130%" filterUnits="userSpaceOnUse">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor={C.line} floodOpacity="0.25" />
        </filter>
      </defs>

      <g filter={`url(#${shadow})`}>
        {/* 1. cable (block ke peeche khatam hota hai) */}
        <rect x="46.5" y="0" width="7" height="147" fill={`url(#${cable})`} stroke={C.line} strokeWidth="0.8" />
        <rect x="43.5" y="139" width="13" height="8" rx="2.5" fill={C.body} stroke={C.line} strokeWidth="1.8" />

        {/* 2. hook (sabse neeche wali layer — shank iske upar aata hai, jod nahi dikhta) */}
        <path
          d="M 45 218 L 55 218 C 55 226 56 231 59 235 C 63 240 66 247 65 255 C 63 264 55 272 45 272 C 34 272 26 262 26 252 C 26 244 31 237 35 237 C 38 237 39 242 37 246 C 34 252 38 260 45 260 C 51 260 54 254 54 246 C 54 238 49 232 45 227 Z"
          fill={HOOK.fill}
          stroke={HOOK.line}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M 63 244 C 65 251 63 261 57 266 C 51 270 45 270 39 267" stroke={HOOK.glow} strokeWidth="3.2" strokeLinecap="round" fill="none" />
        <path d="M 29 250 C 28 243 32 238 35 238" stroke={HOOK.glow} strokeWidth="1.6" strokeLinecap="round" fill="none" />

        {/* 3. shank (hook ke upar, block ke neeche — dono jod chhup jaate hain) */}
        <rect x="43.5" y="200" width="13" height="20" rx="3" fill={C.body} stroke={C.line} strokeWidth="1.8" />
        <line x1="44.5" y1="211" x2="55.5" y2="211" stroke={C.line} strokeOpacity="0.5" strokeWidth="1.4" />

        {/* 4. block (sabse upar) */}
        <path
          d="M 22 145 L 78 145 A 6 6 0 0 1 84 151 L 84 165 L 73 199 A 6 6 0 0 1 67 205 L 33 205 A 6 6 0 0 1 27 199 L 16 165 L 16 151 A 6 6 0 0 1 22 145 Z"
          fill={C.block}
          stroke={C.line}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {bolts.map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="2.4" fill={C.line} />
            <circle cx={cx - 0.8} cy={cy - 0.8} r="0.9" fill={C.shine} />
          </g>
        ))}
        <rect x="23" y="159" width="54" height="17" rx="3.5" fill={`url(#${hazard})`} stroke={C.line} strokeWidth="2" />

        {/* sheave (pulley) */}
        <circle cx="50" cy="187" r="12" fill={C.line} />
        <circle cx="50" cy="187" r="9.2" fill={C.mid} stroke={C.line} strokeWidth="1.2" />
        <circle cx="50" cy="187" r="4.8" fill={C.line} />
        <circle cx="48.5" cy="185.5" r="1.4" fill={C.shine} />
      </g>
    </svg>
  );
}