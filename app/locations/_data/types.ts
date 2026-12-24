export type City = {
  name: string;
  slug: string;
  /** Optional: city-specific paragraph. Replaces the state note on that city's page. */
  intro?: string;
  /** Photo for its card and page hero. Without one, the drawing shows. */
  image?: string;
  /** Changes made to this page only. */
  content?: Record<string, string>;
};

export type State = {
  name: string;
  slug: string;
  /** Follows city names: "Austin, TX", "London, UK". */
  abbr: string;
  /** What shapes projects here. Shown on the state page and its city pages. */
  note?: string;
  image?: string;
  /** Changes made to this page only. */
  content?: Record<string, string>;
  cities: City[];
};

export type Country = {
  name: string;
  slug: string;
  /** How the name reads mid-sentence: "firms in the USA". */
  inSentence: string;
  /** "US" in "US Code Compliance". */
  adjective: string;
  /** "State" / "Province" */
  regionLabel: string;
  regionLabelPlural: string;
  /** What the places under a region are: "City" or "Area". */
  placeLabel: string;
  codes: string;
  /** How many regions to show before the "View all" button. */
  featuredCount: number;
  /** One line on the country card of the main locations page. */
  summary?: string;
  /** Photo for its card and page hero, e.g. "/usa.webp". Without one, the drawing shows. */
  image?: string;
  /** Changes made to this page only. */
  content?: Record<string, string>;
  /** Optional paragraph shown on the country page. */
  note?: string;
  states: State[];
};

export type Office = {
  label: string;
  address: string;
  phone: string;
  country: string;
  state: string;
  city: string;
};
