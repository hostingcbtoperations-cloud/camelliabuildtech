"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/* -------------------------------------------------------------------------- */
/*  Website analytics tracker — add ONCE in app/layout.tsx inside <body>:      */
/*    <Analytics />                                                            */
/*  Records every page view (also client-side navigation) + time on page.      */
/*  Admin pages are never tracked.                                             */
/* -------------------------------------------------------------------------- */

const VID_KEY = "cb_vid";
const SID_KEY = "cb_sid";
const SESSION_MS = 30 * 60 * 1000; // new session after 30 min idle

const rid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID().replace(/-/g, "")
    : Math.random().toString(36).slice(2) + Date.now().toString(36);

function visitorId() {
  try {
    let v = localStorage.getItem(VID_KEY);
    if (!v) {
      v = rid();
      localStorage.setItem(VID_KEY, v);
    }
    return v;
  } catch {
    return rid();
  }
}

function sessionId() {
  try {
    const raw = localStorage.getItem(SID_KEY);
    const now = Date.now();
    const s = raw ? (JSON.parse(raw) as { id: string; last: number }) : null;
    const id = s && now - s.last < SESSION_MS ? s.id : rid();
    localStorage.setItem(SID_KEY, JSON.stringify({ id, last: now }));
    return id;
  } catch {
    return rid();
  }
}

export default function Analytics() {
  const path = usePathname();
  const current = useRef<{ id: string; start: number } | null>(null);
  const firstLoad = useRef(true);

  // send time-on-page for the current view
  const leave = () => {
    const c = current.current;
    if (!c) return;
    current.current = null;
    const body = JSON.stringify({ id: c.id, duration_ms: Math.round(Date.now() - c.start) });
    try {
      if (!navigator.sendBeacon?.("/api/track/leave", new Blob([body], { type: "application/json" }))) {
        void fetch("/api/track/leave", { method: "POST", body, keepalive: true });
      }
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    if (!path || path.startsWith("/admin")) return;
    leave(); // previous page finished

    // wait a moment so document.title has the new page's title
    const t = setTimeout(() => {
      const q = new URLSearchParams(window.location.search);
      const payload = {
        vid: visitorId(),
        sid: sessionId(),
        path,
        title: document.title.slice(0, 300),
        referrer: firstLoad.current ? document.referrer.slice(0, 1000) : "",
        screen: `${window.screen.width}x${window.screen.height}`,
        lang: navigator.language?.slice(0, 20),
        utm_source: q.get("utm_source")?.slice(0, 100) ?? undefined,
        utm_medium: q.get("utm_medium")?.slice(0, 100) ?? undefined,
        utm_campaign: q.get("utm_campaign")?.slice(0, 150) ?? undefined,
      };
      firstLoad.current = false;

      fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      })
        .then((r) => (r.ok && r.status !== 204 ? (r.json() as Promise<{ id?: string }>) : null))
        .then((d) => {
          if (d?.id) current.current = { id: d.id, start: Date.now() };
        })
        .catch(() => null);
    }, 400);

    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  // tab closed / switched away
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden") leave();
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", leave);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", leave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
