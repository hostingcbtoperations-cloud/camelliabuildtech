import "server-only";
import { createSign } from "node:crypto";
import { env } from "./config";
import type { PerfRow } from "./types";

const b64 = (v: object) => Buffer.from(JSON.stringify(v)).toString("base64url");
let cached: { token: string; expires: number } | null = null;

export class QuotaError extends Error {}

async function accessToken(): Promise<string> {
  if (cached && cached.expires > Date.now() + 60_000) return cached.token;
  const now = Math.floor(Date.now() / 1000);
  const unsigned =
    b64({ alg: "RS256", typ: "JWT" }) +
    "." +
    b64({
      iss: env("GOOGLE_SERVICE_ACCOUNT_EMAIL"),
      scope: "https://www.googleapis.com/auth/webmasters.readonly",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    });
  const key = env("GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY").replace(/^"|"$/g, "").replace(/\\n/g, "\n");
  const signature = createSign("RSA-SHA256").update(unsigned).sign(key, "base64url");

  const r = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) {
    throw new Error(`Google login failed: ${j.error_description ?? j.error ?? r.status}`);
  }
  cached = { token: j.access_token, expires: Date.now() + j.expires_in * 1000 };
  return j.access_token;
}

async function call<T>(url: string, body: object): Promise<T> {
  const r = await fetch(url, {
    method: "POST",
    cache: "no-store",
    signal: AbortSignal.timeout(30_000),
    headers: { Authorization: `Bearer ${await accessToken()}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) {
    const msg: string = j.error?.message ?? `HTTP ${r.status}`;
    if (r.status === 429 || /quota/i.test(msg)) throw new QuotaError(`Google quota reached: ${msg}`);
    throw new Error(`Search Console: ${msg}`);
  }
  return j as T;
}

/* ---------- Index status ---------- */

export interface Inspection {
  inspectionResultLink?: string;
  indexStatusResult?: {
    verdict?: string;
    coverageState?: string;
    indexingState?: string;
    robotsTxtState?: string;
    pageFetchState?: string;
    googleCanonical?: string;
    userCanonical?: string;
    lastCrawlTime?: string;
  };
}

export async function inspectUrl(url: string): Promise<Inspection> {
  const j = await call<{ inspectionResult?: Inspection }>(
    "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
    // languageCode fixed, because coverageState is human text that we compare
    { inspectionUrl: url, siteUrl: env("GSC_SITE_URL"), languageCode: "en-US" },
  );
  return j.inspectionResult ?? {};
}

/* ---------- Rank / performance ---------- */

/** YYYY-MM-DD, N days ago in Pacific time (Search Console's clock). */
export function gscDate(daysAgo: number): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(
    new Date(Date.now() - daysAgo * 86_400_000),
  );
}

interface ApiRow { keys?: string[]; clicks: number; impressions: number; position: number }

export async function performance(opts: {
  from: number; // days ago
  to: number; // days ago
  dimensions: ("page" | "query" | "date")[];
  pageUrls?: string[];
  limit?: number;
}): Promise<(Omit<PerfRow, "key"> & { keys: string[] })[]> {
  const rowLimit = Math.min(opts.limit ?? 25_000, 25_000);
  const out: ApiRow[] = [];
  for (let startRow = 0; startRow < 100_000; startRow += rowLimit) {
    const { rows = [] } = await call<{ rows?: ApiRow[] }>(
      `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(env("GSC_SITE_URL"))}/searchAnalytics/query`,
      {
        startDate: gscDate(opts.from),
        endDate: gscDate(opts.to),
        dimensions: opts.dimensions,
        dataState: "all", // include the freshest, not yet final, days
        rowLimit,
        startRow,
        ...(opts.pageUrls && {
          dimensionFilterGroups: [{
            filters: [{
              dimension: "page",
              operator: "includingRegex",
              expression: `^(${opts.pageUrls.map((u) => u.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})$`,
            }],
          }],
        }),
      },
    );
    out.push(...rows);
    if (opts.limit || rows.length < rowLimit) break;
  }
  return out.map((r) => ({ keys: r.keys ?? [], clicks: r.clicks, impressions: r.impressions, position: r.position }));
}
