/* ========================================================================== */
/*  Locations data – shared by the Virtual Architect Assistants page and the  */
/*  nested city pages at /locations/[slug].                                   */
/*  Replace the cities, text and photos with your real locations.             */
/* ========================================================================== */

export type Location = {
  slug: string;
  city: string;
  region: string;
  lat: number;
  lng: number;
  timezone: string;
  image: string; // Unsplash photo id – swap for your own image URL if you like
  blurb: string;
};

export const LOCATIONS: Location[] = [
  { slug: "new-york", city: "New York", region: "United States", lat: 40.71, lng: -74.01, timezone: "Eastern Time (ET)", image: "1496442226666-8d4d0e62e6e9",
    blurb: "Dedicated virtual architect assistants for New York firms, working Eastern Time hours as part of your team." },
  { slug: "los-angeles", city: "Los Angeles", region: "United States", lat: 34.05, lng: -118.24, timezone: "Pacific Time (PT)", image: "1534190760961-74e8c1c5c3da",
    blurb: "Support for Los Angeles studios on Pacific Time, from early design through construction documents." },
  { slug: "chicago", city: "Chicago", region: "United States", lat: 41.88, lng: -87.63, timezone: "Central Time (CT)", image: "1494522855154-9297ac14b55f",
    blurb: "Experienced assistants for Chicago practices, aligned with Central Time and your office standards." },
  { slug: "miami", city: "Miami", region: "United States", lat: 25.76, lng: -80.19, timezone: "Eastern Time (ET)", image: "1533106497176-45ae19e68ba2",
    blurb: "Drafting, modeling and documentation support for Miami firms, working Eastern Time hours." },
  { slug: "toronto", city: "Toronto", region: "Canada", lat: 43.65, lng: -79.38, timezone: "Eastern Time (ET)", image: "1517090504586-fde19ea6066f",
    blurb: "Virtual architect assistants for Toronto firms, joining your daily routine on Eastern Time." },
  { slug: "london", city: "London", region: "United Kingdom", lat: 51.51, lng: -0.13, timezone: "UK Time (GMT/BST)", image: "1513635269975-59663e0ac1ad",
    blurb: "Skilled assistants supporting London practices during UK working hours." },
  { slug: "sydney", city: "Sydney", region: "Australia", lat: -33.87, lng: 151.21, timezone: "Australian Eastern Time (AET)", image: "1506973035872-a4ec16b8e8d9",
    blurb: "Full-time support for Sydney studios, working Australian Eastern Time hours." },
  { slug: "dubai", city: "Dubai", region: "United Arab Emirates", lat: 25.2, lng: 55.27, timezone: "Gulf Standard Time (GST)", image: "1512453979798-5ea266f8880c",
    blurb: "Virtual architect assistants for Dubai firms, aligned with Gulf Standard Time." },
];

export const getLocation = (slug: string) => LOCATIONS.find((l) => l.slug === slug);

export const locationImage = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

/* -------------------------------------------------------------------------- */
/*  Dotted world map                                                          */
/*  Grid: 144 columns × 56 rows, 2.5° per cell, from 80°N down to 57.5°S.     */
/*  Each row is run-length encoded (base 36): water, land, water, land …       */
/* -------------------------------------------------------------------------- */
export const MAP_COLS = 144;
export const MAP_ROWS = 56;
const STEP = 2.5;
const TOP = 80;

export const WORLD_MAP: string[] = [
  "x.b.2.i.e.5.p.1.1.2.w",
  "p.1.1.1.6.1.2.1.1.2.4.j.e.1.1.2.v.1.u",
  "r.1.5.7.9.f.v.1.b.a.a.2.2.1.c",
  "m.2.1.2.1.2.1.2.1.1.1.1.1.2.1.1.8.d.u.1.6.1.3.j.5.2.e",
  "7.8.a.7.1.2.3.1.2.3.6.1.1.b.i.3.f.11.4.1.3",
  "0.2.4.r.1.5.2.1.1.3.5.8.j.a.3.a.1.16",
  "2.1.2.w.1.1.2.4.6.5.7.3.b.4.1.4.2.1k",
  "6.t.3.1.5.1.7.3.j.5.1.1l.1.6",
  "5.8.2.j.7.3.a.1.g.1.2.6.1.1.2.1e.4.1.5",
  "9.2.8.g.6.6.m.2.6.3.2.1a.7.2.7",
  "6.1.d.j.2.7.l.2.4.1.4.1a.8.3.1.1.5",
  "l.i.2.9.i.1.1.3.1.1i.g",
  "l.o.4.1.m.1k.1.1.e",
  "m.o.4.1.k.1l.g",
  "m.n.1.1.p.c.1.1.1.4.1.z.h",
  "m.m.o.5.2.3.1.4.6.2.2.v.4.1.f",
  "m.k.q.4.3.1.2.1.1.1.1.a.1.r.1.2.5.1.f",
  "n.i.r.3.6.1.5.9.2.r.2.1.3.1.g",
  "o.h.s.7.9.z.5.2.h",
  "p.f.s.a.2.1.5.y.4.1.j",
  "r.9.2.1.t.n.1.t.n",
  "q.1.1.5.6.1.r.i.1.6.1.r.o",
  "r.1.1.4.x.k.1.6.1.1.4.m.n",
  "u.3.5.2.p.m.1.8.4.8.1.8.r",
  "u.3.3.1.4.1.o.l.1.7.6.6.2.5.u",
  "v.6.t.m.1.5.7.4.5.5.5.1.n",
  "z.4.q.n.1.3.a.2.7.5.4.1.n",
  "11.1.r.o.4.1.8.2.7.1.1.3.4.2.m",
  "12.1.3.1.1.3.j.q.b.1.7.1.2.1.4.1.o",
  "15.8.i.p.c.1.h.1.l",
  "15.a.h.2.4.h.j.1.1.1.5.2.o",
  "15.b.o.e.k.2.1.1.3.2.p",
  "z.1.4.c.o.d.n.1.3.3.p",
  "14.e.m.c.o.3.1.3.1.1.4.1.1.1.g",
  "14.h.k.b.p.1.d.3.e",
  "14.i.j.b.r.2.7.1.2.4.d",
  "15.h.j.b.x.1.9.2.b",
  "15.g.k.b.10.3.h",
  "16.e.l.b.3.1.u.4.3.1.e",
  "17.d.l.a.3.2.t.9.e",
  "18.c.l.9.4.2.s.b.d",
  "18.b.n.8.3.2.q.f.c",
  "18.9.p.8.4.1.q.g.b",
  "18.9.p.7.x.f.b",
  "17.9.r.5.y.f.b",
  "17.8.s.4.z.4.4.7.b",
  "17.6.26.5.c",
  "17.6.27.4.c",
  "17.4.2n.1.1",
  "16.5.2b.1.9.1.3",
  "17.2.2m.1.4",
  "16.4.2q",
  "16.3.2r",
  "16.2.2s",
  "18.1.2r",
  "40",
];

/** Position of a lat/lng on the map, as percentages */
export const mapPosition = (lat: number, lng: number) => ({
  left: `${((lng + 180) / STEP / MAP_COLS) * 100}%`,
  top: `${(((TOP - lat) / STEP + 0.5) / MAP_ROWS) * 100}%`,
});

/** One SVG path with a small square for every land cell */
export const worldDotsPath = (() => {
  let d = "";
  WORLD_MAP.forEach((row, y) => {
    let x = 0;
    let land = false;
    row.split(".").forEach((v) => {
      const n = parseInt(v, 36);
      if (land) for (let i = 0; i < n; i++) d += `M${(x + i) * 10 + 2.5} ${y * 10 + 2.5}h5v5h-5z`;
      x += n;
      land = !land;
    });
  });
  return d;
})();