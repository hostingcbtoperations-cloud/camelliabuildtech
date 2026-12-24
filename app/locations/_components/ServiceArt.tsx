export type ServiceArtKind = "architectural" | "structural" | "mep" | "scan";

/** Line drawings for the four service cards. */
export default function ServiceArt({ kind }: { kind: ServiceArtKind }) {
  return (
    <svg
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      fill="none"
      stroke="var(--art-line)"
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {art[kind]}
    </svg>
  );
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const art = {
  architectural: (
    <>
      <path d="M160 24 280 58V180H160z" fill="var(--cb-blue)" fillOpacity=".55" />
      <path d="M160 24 50 62V180H160z" fill="var(--art-fill)" />
      <path
        strokeOpacity=".6"
        d={
          range(5).map((i) => `M160 ${50 + i * 27}L280 ${80 + i * 23}M160 ${50 + i * 27}L50 ${84 + i * 22}`).join("") +
          range(4).map((i) => `M${184 + i * 24} ${31 + i * 7}V180M${72 + i * 22} ${54 - i * 7.6}V180`).join("")
        }
      />
      <path d="M160 77 296 106v14L160 91z" fill="#ffffff" fillOpacity=".9" />
    </>
  ),
  structural: (
    <>
      <path
        strokeWidth="5"
        stroke="var(--art-line)"
        strokeOpacity=".92"
        d={range(4).map((i) => `M${48 + i * 74} 26V180`).join("") + range(3).map((i) => `M34 ${40 + i * 52}H286`).join("")}
      />
      <path
        stroke="var(--cb-blue)"
        strokeWidth="3"
        d="M48 92 122 40M48 40 122 92M196 144 270 92M196 92 270 144"
      />
      <path
        strokeOpacity=".35"
        d={range(4).map((i) => `M${48 + i * 74} 26l24 -16V164`).join("") + range(3).map((i) => `M72 ${24 + i * 52}H306`).join("")}
      />
      {range(12).map((i) => (
        <rect key={i} x={42 + (i % 4) * 74} y={34 + Math.floor(i / 4) * 52} width="12" height="12" fill="var(--art-fill)" />
      ))}
    </>
  ),
  mep: (
    <>
      <path d="M0 34H206a18 18 0 0 1 18 18V180H178V80H0z" fill="var(--art-fill)" />
      <path strokeOpacity=".6" d="M40 34v46M88 34v46M136 34v46M178 104h46M178 142h46" />
      <path d="M0 112H262V0" stroke="var(--cb-blue)" strokeWidth="13" />
      <path d="M0 140H288V0" stroke="var(--art-line)" strokeOpacity=".9" strokeWidth="7" />
      <path d="M52 103v18M120 103v18M253 60h18M253 24h18" strokeWidth="4" />
      <circle cx="262" cy="112" r="20" strokeDasharray="4 4" />
    </>
  ),
  scan: (
    <>
      <path strokeOpacity=".45" d="M0 0 84 44V130L0 180M320 0 236 44V130l84 50M84 44H236M84 130H236" />
      <path
        stroke="var(--cb-blue)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray=".1 9"
        d={range(9).map((i) => `M160 76 ${12 + i * 37} ${i % 2 ? 6 : 20}`).join("") + "M160 76 8 60M160 76 312 60M160 76 8 104M160 76 312 104"}
      />
      <path d="M160 104 124 180M160 104l36 76M160 104v76" strokeWidth="4" />
      <rect x="136" y="50" width="48" height="50" fill="#ffffff" />
      <rect x="152" y="50" width="16" height="50" fill="var(--art-fill)" />
      <circle cx="160" cy="72" r="5" fill="var(--cb-blue)" />
      <path d="M146 104h28" strokeWidth="5" />
    </>
  ),
};
