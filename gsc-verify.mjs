// Search Console ke "Failed to add user: email not found" bug ka hal:
// service account khud site verify karke owner ban jata hai.
//
// 1) node --env-file=.env.local gsc-verify.mjs token    -> public/ me google....html file banati hai
// 2) site deploy karo
// 3) node --env-file=.env.local gsc-verify.mjs verify   -> verify karke Search Console me jodti hai
import { createSign } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";

const SITE = "https://www.camelliabuildtech.com/"; // Search Console property jaisa hi, aakhir me / ke saath
const VERIFY_API = "https://www.googleapis.com/siteVerification/v1";
const SCOPES = "https://www.googleapis.com/auth/siteverification https://www.googleapis.com/auth/webmasters";

const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
const key = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.replace(/\\n/g, "\n");
const site = { type: "SITE", identifier: SITE };

async function request(url, options) {
  const res = await fetch(url, options);
  const text = await res.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {}
  if (!res.ok) throw new Error(data.error?.message ?? data.error_description ?? `${res.status} ${text.slice(0, 200)}`);
  return data;
}

async function login() {
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const now = Math.floor(Date.now() / 1000);
  const body = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: email,
    scope: SCOPES,
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign("RSA-SHA256").update(body).sign(key, "base64url");
  const data = await request("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${body}.${signature}` }),
  });
  return { Authorization: `Bearer ${data.access_token}`, "Content-Type": "application/json" };
}

async function main() {
  const step = process.argv[2];
  if (step !== "token" && step !== "verify") throw new Error("Aise chalao: node --env-file=.env.local gsc-verify.mjs token  (ya verify)");
  if (!email || !key) throw new Error(".env.local me GOOGLE_SERVICE_ACCOUNT_EMAIL / GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY nahi mila");

  const headers = await login();
  const { token } = await request(`${VERIFY_API}/token`, {
    method: "POST",
    headers,
    body: JSON.stringify({ verificationMethod: "FILE", site }),
  });
  if (!/^google[\w-]+\.html$/.test(token)) throw new Error(`Anjaan token mila: ${token}`);
  const content = `google-site-verification: ${token}`;

  if (step === "token") {
    if (!existsSync("public")) throw new Error("public folder nahi mila. Script ko project ke root (package.json wale folder) se chalao");
    writeFileSync(`public/${token}`, content);
    console.log(`Ban gayi: public/${token}\nAb site deploy karo, phir ye link khol kar dekho: ${SITE}${token}`);
    return;
  }

  const live = await fetch(SITE + token);
  if (!live.ok || (await live.text()).trim() !== content) throw new Error(`File abhi live nahi hai: ${SITE}${token} (status ${live.status}). Pehle deploy karo`);

  await request(`${VERIFY_API}/webResource?verificationMethod=FILE`, { method: "POST", headers, body: JSON.stringify({ site }) });
  await request(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}`, { method: "PUT", headers });
  const { siteEntry = [] } = await request("https://www.googleapis.com/webmasters/v3/sites", { headers });
  const found = siteEntry.find((s) => s.siteUrl === SITE);
  if (!found) throw new Error("Verify ho gaya, par property list me abhi nahi dikhi. 5 minute baad dobara chalao");
  console.log(`Ho gaya: ${SITE} -> ${found.permissionLevel}`);
}

main().catch((e) => {
  console.error("Error:", e.message);
  process.exitCode = 1;
});
