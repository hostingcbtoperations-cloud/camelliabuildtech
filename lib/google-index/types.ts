export type IndexStatus = "indexed" | "not_indexed" | "unknown";

export interface IndexPage {
  url: string;
  in_sitemap: boolean;
  status: IndexStatus;
  coverage_state: string | null;
  indexing_state: string | null;
  robots_state: string | null;
  fetch_state: string | null;
  google_canonical: string | null;
  user_canonical: string | null;
  last_crawl_at: string | null;
  inspection_link: string | null;
  inspected_at: string | null;
  attempted_at: string | null;
  inspect_error: string | null;
  site_noindex: boolean | null;
  http_status: number | null;
  clicks: number;
  impressions: number;
  position: number | null;
  prev_position: number | null;
  top_query: string | null;
  top_query_position: number | null;
  synced_at: string | null;
}

export interface RankCheck {
  id: number;
  keyword: string;
  country: string;
  position: number | null;
  url: string | null;
  depth: number;
  checked_at: string;
}

export interface PerfRow {
  key: string;
  clicks: number;
  impressions: number;
  position: number;
}

export interface Summary {
  total: number;
  indexed: number;
  not_indexed: number;
  unknown: number;
  noindex: number;
  top10: number;
  lastSync: string | null;
}

export const FILTERS = ["all", "indexed", "not_indexed", "unknown", "noindex", "top10"] as const;
export type Filter = (typeof FILTERS)[number];
