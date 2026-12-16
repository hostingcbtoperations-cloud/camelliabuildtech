"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Country code dropdown — saari countries: flag + naam + code, search ke saath */
/*  Rakho: components/shared/CountryCodeSelect.tsx                            */
/*  Flags SVG images hain (emoji nahi): Windows par emoji flags nahi dikhte.  */
/* -------------------------------------------------------------------------- */

export type Country = { iso: string; code: string; name: string };

/* Ye list me sabse upar dikhte hain (main markets) */
const TOP = ["US", "CA", "GB", "AU", "AE", "SA", "IN", "DE", "NZ"];

/* Search ke liye chhote naam */
const ALIASES: Record<string, string> = {
  US: "usa america",
  GB: "uk england scotland wales britain",
  AE: "uae dubai abu dhabi",
  SA: "ksa",
};

// prettier-ignore
const COUNTRIES: any[] = [
  { iso: "AF", code: "+93", name: "Afghanistan" },
  { iso: "AX", code: "+358", name: "Åland Islands" },
  { iso: "AL", code: "+355", name: "Albania" },
  { iso: "DZ", code: "+213", name: "Algeria" },
  { iso: "AS", code: "+1", name: "American Samoa" },
  { iso: "AD", code: "+376", name: "Andorra" },
  { iso: "AO", code: "+244", name: "Angola" },
  { iso: "AI", code: "+1", name: "Anguilla" },
  { iso: "AG", code: "+1", name: "Antigua & Barbuda" },
  { iso: "AR", code: "+54", name: "Argentina" },
  { iso: "AM", code: "+374", name: "Armenia" },
  { iso: "AW", code: "+297", name: "Aruba" },
  { iso: "AU", code: "+61", name: "Australia" },
  { iso: "AT", code: "+43", name: "Austria" },
  { iso: "AZ", code: "+994", name: "Azerbaijan" },
  { iso: "BS", code: "+1", name: "Bahamas" },
  { iso: "BH", code: "+973", name: "Bahrain" },
  { iso: "BD", code: "+880", name: "Bangladesh" },
  { iso: "BB", code: "+1", name: "Barbados" },
  { iso: "BY", code: "+375", name: "Belarus" },
  { iso: "BE", code: "+32", name: "Belgium" },
  { iso: "BZ", code: "+501", name: "Belize" },
  { iso: "BJ", code: "+229", name: "Benin" },
  { iso: "BM", code: "+1", name: "Bermuda" },
  { iso: "BT", code: "+975", name: "Bhutan" },
  { iso: "BO", code: "+591", name: "Bolivia" },
  { iso: "BA", code: "+387", name: "Bosnia & Herzegovina" },
  { iso: "BW", code: "+267", name: "Botswana" },
  { iso: "BR", code: "+55", name: "Brazil" },
  { iso: "IO", code: "+246", name: "British Indian Ocean Territory" },
  { iso: "VG", code: "+1", name: "British Virgin Islands" },
  { iso: "BN", code: "+673", name: "Brunei" },
  { iso: "BG", code: "+359", name: "Bulgaria" },
  { iso: "BF", code: "+226", name: "Burkina Faso" },
  { iso: "BI", code: "+257", name: "Burundi" },
  { iso: "KH", code: "+855", name: "Cambodia" },
  { iso: "CM", code: "+237", name: "Cameroon" },
  { iso: "CA", code: "+1", name: "Canada" },
  { iso: "CV", code: "+238", name: "Cape Verde" },
  { iso: "BQ", code: "+599", name: "Caribbean Netherlands" },
  { iso: "KY", code: "+1", name: "Cayman Islands" },
  { iso: "CF", code: "+236", name: "Central African Republic" },
  { iso: "TD", code: "+235", name: "Chad" },
  { iso: "CL", code: "+56", name: "Chile" },
  { iso: "CN", code: "+86", name: "China" },
  { iso: "CX", code: "+61", name: "Christmas Island" },
  { iso: "CC", code: "+61", name: "Cocos (Keeling) Islands" },
  { iso: "CO", code: "+57", name: "Colombia" },
  { iso: "KM", code: "+269", name: "Comoros" },
  { iso: "CD", code: "+243", name: "Congo (DRC)" },
  { iso: "CG", code: "+242", name: "Congo (Republic)" },
  { iso: "CK", code: "+682", name: "Cook Islands" },
  { iso: "CR", code: "+506", name: "Costa Rica" },
  { iso: "CI", code: "+225", name: "Côte d'Ivoire" },
  { iso: "HR", code: "+385", name: "Croatia" },
  { iso: "CU", code: "+53", name: "Cuba" },
  { iso: "CW", code: "+599", name: "Curaçao" },
  { iso: "CY", code: "+357", name: "Cyprus" },
  { iso: "CZ", code: "+420", name: "Czechia" },
  { iso: "DK", code: "+45", name: "Denmark" },
  { iso: "DJ", code: "+253", name: "Djibouti" },
  { iso: "DM", code: "+1", name: "Dominica" },
  { iso: "DO", code: "+1", name: "Dominican Republic" },
  { iso: "EC", code: "+593", name: "Ecuador" },
  { iso: "EG", code: "+20", name: "Egypt" },
  { iso: "SV", code: "+503", name: "El Salvador" },
  { iso: "GQ", code: "+240", name: "Equatorial Guinea" },
  { iso: "ER", code: "+291", name: "Eritrea" },
  { iso: "EE", code: "+372", name: "Estonia" },
  { iso: "SZ", code: "+268", name: "Eswatini" },
  { iso: "ET", code: "+251", name: "Ethiopia" },
  { iso: "FK", code: "+500", name: "Falkland Islands" },
  { iso: "FO", code: "+298", name: "Faroe Islands" },
  { iso: "FJ", code: "+679", name: "Fiji" },
  { iso: "FI", code: "+358", name: "Finland" },
  { iso: "FR", code: "+33", name: "France" },
  { iso: "GF", code: "+594", name: "French Guiana" },
  { iso: "PF", code: "+689", name: "French Polynesia" },
  { iso: "GA", code: "+241", name: "Gabon" },
  { iso: "GM", code: "+220", name: "Gambia" },
  { iso: "GE", code: "+995", name: "Georgia" },
  { iso: "DE", code: "+49", name: "Germany" },
  { iso: "GH", code: "+233", name: "Ghana" },
  { iso: "GI", code: "+350", name: "Gibraltar" },
  { iso: "GR", code: "+30", name: "Greece" },
  { iso: "GL", code: "+299", name: "Greenland" },
  { iso: "GD", code: "+1", name: "Grenada" },
  { iso: "GP", code: "+590", name: "Guadeloupe" },
  { iso: "GU", code: "+1", name: "Guam" },
  { iso: "GT", code: "+502", name: "Guatemala" },
  { iso: "GG", code: "+44", name: "Guernsey" },
  { iso: "GN", code: "+224", name: "Guinea" },
  { iso: "GW", code: "+245", name: "Guinea-Bissau" },
  { iso: "GY", code: "+592", name: "Guyana" },
  { iso: "HT", code: "+509", name: "Haiti" },
  { iso: "HN", code: "+504", name: "Honduras" },
  { iso: "HK", code: "+852", name: "Hong Kong" },
  { iso: "HU", code: "+36", name: "Hungary" },
  { iso: "IS", code: "+354", name: "Iceland" },
  { iso: "IN", code: "+91", name: "India" },
  { iso: "ID", code: "+62", name: "Indonesia" },
  { iso: "IR", code: "+98", name: "Iran" },
  { iso: "IQ", code: "+964", name: "Iraq" },
  { iso: "IE", code: "+353", name: "Ireland" },
  { iso: "IM", code: "+44", name: "Isle of Man" },
  { iso: "IL", code: "+972", name: "Israel" },
  { iso: "IT", code: "+39", name: "Italy" },
  { iso: "JM", code: "+1", name: "Jamaica" },
  { iso: "JP", code: "+81", name: "Japan" },
  { iso: "JE", code: "+44", name: "Jersey" },
  { iso: "JO", code: "+962", name: "Jordan" },
  { iso: "KZ", code: "+7", name: "Kazakhstan" },
  { iso: "KE", code: "+254", name: "Kenya" },
  { iso: "KI", code: "+686", name: "Kiribati" },
  { iso: "XK", code: "+383", name: "Kosovo" },
  { iso: "KW", code: "+965", name: "Kuwait" },
  { iso: "KG", code: "+996", name: "Kyrgyzstan" },
  { iso: "LA", code: "+856", name: "Laos" },
  { iso: "LV", code: "+371", name: "Latvia" },
  { iso: "LB", code: "+961", name: "Lebanon" },
  { iso: "LS", code: "+266", name: "Lesotho" },
  { iso: "LR", code: "+231", name: "Liberia" },
  { iso: "LY", code: "+218", name: "Libya" },
  { iso: "LI", code: "+423", name: "Liechtenstein" },
  { iso: "LT", code: "+370", name: "Lithuania" },
  { iso: "LU", code: "+352", name: "Luxembourg" },
  { iso: "MO", code: "+853", name: "Macao" },
  { iso: "MG", code: "+261", name: "Madagascar" },
  { iso: "MW", code: "+265", name: "Malawi" },
  { iso: "MY", code: "+60", name: "Malaysia" },
  { iso: "MV", code: "+960", name: "Maldives" },
  { iso: "ML", code: "+223", name: "Mali" },
  { iso: "MT", code: "+356", name: "Malta" },
  { iso: "MH", code: "+692", name: "Marshall Islands" },
  { iso: "MQ", code: "+596", name: "Martinique" },
  { iso: "MR", code: "+222", name: "Mauritania" },
  { iso: "MU", code: "+230", name: "Mauritius" },
  { iso: "YT", code: "+262", name: "Mayotte" },
  { iso: "MX", code: "+52", name: "Mexico" },
  { iso: "FM", code: "+691", name: "Micronesia" },
  { iso: "MD", code: "+373", name: "Moldova" },
  { iso: "MC", code: "+377", name: "Monaco" },
  { iso: "MN", code: "+976", name: "Mongolia" },
  { iso: "ME", code: "+382", name: "Montenegro" },
  { iso: "MS", code: "+1", name: "Montserrat" },
  { iso: "MA", code: "+212", name: "Morocco" },
  { iso: "MZ", code: "+258", name: "Mozambique" },
  { iso: "MM", code: "+95", name: "Myanmar" },
  { iso: "NA", code: "+264", name: "Namibia" },
  { iso: "NR", code: "+674", name: "Nauru" },
  { iso: "NP", code: "+977", name: "Nepal" },
  { iso: "NL", code: "+31", name: "Netherlands" },
  { iso: "NC", code: "+687", name: "New Caledonia" },
  { iso: "NZ", code: "+64", name: "New Zealand" },
  { iso: "NI", code: "+505", name: "Nicaragua" },
  { iso: "NE", code: "+227", name: "Niger" },
  { iso: "NG", code: "+234", name: "Nigeria" },
  { iso: "NU", code: "+683", name: "Niue" },
  { iso: "NF", code: "+672", name: "Norfolk Island" },
  { iso: "KP", code: "+850", name: "North Korea" },
  { iso: "MK", code: "+389", name: "North Macedonia" },
  { iso: "MP", code: "+1", name: "Northern Mariana Islands" },
  { iso: "NO", code: "+47", name: "Norway" },
  { iso: "OM", code: "+968", name: "Oman" },
  { iso: "PK", code: "+92", name: "Pakistan" },
  { iso: "PW", code: "+680", name: "Palau" },
  { iso: "PS", code: "+970", name: "Palestine" },
  { iso: "PA", code: "+507", name: "Panama" },
  { iso: "PG", code: "+675", name: "Papua New Guinea" },
  { iso: "PY", code: "+595", name: "Paraguay" },
  { iso: "PE", code: "+51", name: "Peru" },
  { iso: "PH", code: "+63", name: "Philippines" },
  { iso: "PL", code: "+48", name: "Poland" },
  { iso: "PT", code: "+351", name: "Portugal" },
  { iso: "PR", code: "+1", name: "Puerto Rico" },
  { iso: "QA", code: "+974", name: "Qatar" },
  { iso: "RE", code: "+262", name: "Réunion" },
  { iso: "RO", code: "+40", name: "Romania" },
  { iso: "RU", code: "+7", name: "Russia" },
  { iso: "RW", code: "+250", name: "Rwanda" },
  { iso: "WS", code: "+685", name: "Samoa" },
  { iso: "SM", code: "+378", name: "San Marino" },
  { iso: "ST", code: "+239", name: "São Tomé & Príncipe" },
  { iso: "SA", code: "+966", name: "Saudi Arabia" },
  { iso: "SN", code: "+221", name: "Senegal" },
  { iso: "RS", code: "+381", name: "Serbia" },
  { iso: "SC", code: "+248", name: "Seychelles" },
  { iso: "SL", code: "+232", name: "Sierra Leone" },
  { iso: "SG", code: "+65", name: "Singapore" },
  { iso: "SX", code: "+1", name: "Sint Maarten" },
  { iso: "SK", code: "+421", name: "Slovakia" },
  { iso: "SI", code: "+386", name: "Slovenia" },
  { iso: "SB", code: "+677", name: "Solomon Islands" },
  { iso: "SO", code: "+252", name: "Somalia" },
  { iso: "ZA", code: "+27", name: "South Africa" },
  { iso: "KR", code: "+82", name: "South Korea" },
  { iso: "SS", code: "+211", name: "South Sudan" },
  { iso: "ES", code: "+34", name: "Spain" },
  { iso: "LK", code: "+94", name: "Sri Lanka" },
  { iso: "BL", code: "+590", name: "St. Barthélemy" },
  { iso: "SH", code: "+290", name: "St. Helena" },
  { iso: "KN", code: "+1", name: "St. Kitts & Nevis" },
  { iso: "LC", code: "+1", name: "St. Lucia" },
  { iso: "MF", code: "+590", name: "St. Martin" },
  { iso: "PM", code: "+508", name: "St. Pierre & Miquelon" },
  { iso: "VC", code: "+1", name: "St. Vincent & Grenadines" },
  { iso: "SD", code: "+249", name: "Sudan" },
  { iso: "SR", code: "+597", name: "Suriname" },
  { iso: "SJ", code: "+47", name: "Svalbard & Jan Mayen" },
  { iso: "SE", code: "+46", name: "Sweden" },
  { iso: "CH", code: "+41", name: "Switzerland" },
  { iso: "SY", code: "+963", name: "Syria" },
  { iso: "TW", code: "+886", name: "Taiwan" },
  { iso: "TJ", code: "+992", name: "Tajikistan" },
  { iso: "TZ", code: "+255", name: "Tanzania" },
  { iso: "TH", code: "+66", name: "Thailand" },
  { iso: "TL", code: "+670", name: "Timor-Leste" },
  { iso: "TG", code: "+228", name: "Togo" },
  { iso: "TK", code: "+690", name: "Tokelau" },
  { iso: "TO", code: "+676", name: "Tonga" },
  { iso: "TT", code: "+1", name: "Trinidad & Tobago" },
  { iso: "TN", code: "+216", name: "Tunisia" },
  { iso: "TR", code: "+90", name: "Turkey" },
  { iso: "TM", code: "+993", name: "Turkmenistan" },
  { iso: "TC", code: "+1", name: "Turks & Caicos Islands" },
  { iso: "TV", code: "+688", name: "Tuvalu" },
  { iso: "VI", code: "+1", name: "U.S. Virgin Islands" },
  { iso: "UG", code: "+256", name: "Uganda" },
  { iso: "UA", code: "+380", name: "Ukraine" },
  { iso: "AE", code: "+971", name: "United Arab Emirates" },
  { iso: "GB", code: "+44", name: "United Kingdom" },
  { iso: "US", code: "+1", name: "United States" },
  { iso: "UY", code: "+598", name: "Uruguay" },
  { iso: "UZ", code: "+998", name: "Uzbekistan" },
  { iso: "VU", code: "+678", name: "Vanuatu" },
  { iso: "VA", code: "+39", name: "Vatican City" },
  { iso: "VE", code: "+58", name: "Venezuela" },
  { iso: "VN", code: "+84", name: "Vietnam" },
  { iso: "WF", code: "+681", name: "Wallis & Futuna" },
  { iso: "EH", code: "+212", name: "Western Sahara" },
  { iso: "YE", code: "+967", name: "Yemen" },
  { iso: "ZM", code: "+260", name: "Zambia" },
  { iso: "ZW", code: "+263", name: "Zimbabwe" },
];

const TOP_COUNTRIES = TOP.map((iso) => COUNTRIES.find((c) => c.iso === iso)!);
const ORDERED = [...TOP_COUNTRIES, ...COUNTRIES.filter((c) => !TOP.includes(c.iso))];

export const getCountry = (iso: string): Country => COUNTRIES.find((c) => c.iso === iso) ?? TOP_COUNTRIES[0];

/* "Côte" -> "cote", taaki bina accent ke bhi search chale */
const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();

function search(query: string): Country[] {
  const q = norm(query.trim());
  if (!q) return ORDERED;
  if (/^\+?[\d\s]+$/.test(q)) {
    const digits = q.replace(/\D/g, "");
    return ORDERED.filter((c) => c.code.slice(1).startsWith(digits));
  }
  const rank = (c: Country) => {
    const name = norm(c.name);
    const words = `${name} ${ALIASES[c.iso] ?? ""}`.split(/[\s(&-]+/);
    if (c.iso.toLowerCase() === q || words.includes(q)) return 0;
    if (name.startsWith(q)) return 1;
    if (words.some((w) => w.startsWith(q))) return 2;
    return `${name} ${ALIASES[c.iso] ?? ""}`.includes(q) ? 3 : 4;
  };
  return ORDERED.map((c) => ({ c, r: rank(c) }))
    .filter((x) => x.r < 4)
    .sort((a, b) => a.r - b.r)
    .map((x) => x.c);
}

function Flag({ iso }: { iso: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://cdn.jsdelivr.net/npm/flag-icons@7.8.0/flags/4x3/${iso.toLowerCase()}.svg`}
      alt=""
      width={24}
      height={18}
      loading="lazy"
      className="h-[18px] w-6 shrink-0 object-cover shadow-[0_0_0_1px_rgba(11,11,12,0.1)]"
    />
  );
}

/** Parent row par `relative` hona chahiye — dropdown usi ke neeche khulta hai. */
export default function CountryCodeSelect({
  name,
  value,
  onChange,
  buttonClassName = "pb-3 text-[16px] font-semibold",
}: {
  /** FormData me is naam se code jata hai, e.g. "+91" */
  name: string;
  /** ISO code, e.g. "IN" (US aur Canada dono +1 hain, isliye code kaafi nahi) */
  value: string;
  onChange: (iso: string) => void;
  /** Button ka text size / padding — form ke inputs se match karne ke liye */
  buttonClassName?: string;
}) {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selected = getCountry(value);
  const results = useMemo(() => search(query), [query]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  /* Sirf list scroll ho, poora page nahi */
  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[active] as HTMLElement | undefined;
    if (!open || !list || !item) return;
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop;
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight;
  }, [active, open, results]);

  function openList() {
    setQuery("");
    setActive(Math.max(0, ORDERED.findIndex((c) => c.iso === selected.iso)));
    setOpen(true);
  }

  function pick(c: Country) {
    onChange(c.iso);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function onSearchKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault(); // warna poora form submit ho jayega
      if (results[active]) pick(results[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    }
  }

  return (
    <div
      ref={rootRef}
      className="shrink-0"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <input type="hidden" name={name} value={selected.code} />
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Country code: ${selected.name} ${selected.code}`}
        onClick={() => (open ? setOpen(false) : openList())}
        className={cn(
          "flex cursor-pointer items-center gap-2 pr-3 text-[#0b0b0c] outline-none focus-visible:text-brand",
          buttonClassName,
        )}
      >
        <Flag iso={selected.iso} />
        {selected.code}
        <svg
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={cn("size-3 transition-transform", open && "rotate-180")}
        >
          <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-full left-0 z-20 mt-2 w-full max-w-[380px] border border-[#0b0b0c]/15 bg-white shadow-[0_18px_50px_-12px_rgba(11,11,12,0.35)]">
          <input
            autoFocus
            type="text"
            role="combobox"
            aria-label="Search country or code"
            aria-expanded="true"
            aria-controls={`${uid}-list`}
            aria-activedescendant={results[active] ? `${uid}-${results[active].iso}` : undefined}
            autoComplete="off"
            placeholder="Search country or code"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onSearchKey}
            className="block w-full border-0 border-b border-[#0b0b0c]/15 bg-transparent px-4 py-3 text-[16px] text-[#0b0b0c] outline-none placeholder:text-[#9aa1ab]"
          />
          <ul
            ref={listRef}
            id={`${uid}-list`}
            role="listbox"
            aria-label="Countries"
            className="relative max-h-[280px] overflow-y-auto overscroll-contain"
          >
            {results.map((c, i) => (
              <li
                key={c.iso}
                id={`${uid}-${c.iso}`}
                role="option"
                aria-selected={c.iso === selected.iso}
                onPointerDown={(e) => e.preventDefault()} // focus search box me hi rahe
                onPointerMove={() => i !== active && setActive(i)}
                onClick={() => pick(c)}
                className={cn(
                  "flex cursor-pointer items-center gap-3 px-4 py-2.5 text-[15px] text-[#0b0b0c]",
                  i === active && "bg-brand/10",
                  c.iso === selected.iso && "font-semibold",
                )}
              >
                <Flag iso={c.iso} />
                <span className="min-w-0 flex-1 truncate">{c.name}</span>
                <span className="shrink-0 text-[#7a7d84]">{c.code}</span>
              </li>
            ))}
          </ul>
          {results.length === 0 && <p className="px-4 py-3 text-[15px] text-[#7a7d84]">No country found</p>}
        </div>
      )}
    </div>
  );
}