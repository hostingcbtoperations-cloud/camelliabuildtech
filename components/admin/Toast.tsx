"use client";

import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { IconCheck, IconX } from "./icons";

export type ToastState = { msg: string; tone: "ok" | "error" } | null;

/** const [toast, showToast] = useToast(); showToast("Saved"); showToast("Failed", "error"); */
export function useToast() {
  const [toast, setToast] = useState<ToastState>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), toast.tone === "error" ? 5000 : 2800);
    return () => clearTimeout(t);
  }, [toast]);

  const show = useCallback((msg: string, tone: "ok" | "error" = "ok") => setToast({ msg, tone }), []);
  return [toast, show] as const;
}

export function Toast({ toast }: { toast: ToastState }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "fixed right-4 bottom-4 left-4 z-[1100] mx-auto flex max-w-sm items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium text-white shadow-2xl transition-all duration-300 sm:left-auto sm:mx-0",
        toast?.tone === "error" ? "bg-red-600" : "bg-slate-900",
        toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      {toast?.tone === "error" ? <IconX className="shrink-0" /> : <IconCheck className="shrink-0 text-emerald-400" />}
      <span className="min-w-0">{toast?.msg}</span>
    </div>
  );
}

/** fetch JSON and throw a readable error on failure */
export async function api<T = unknown>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: init?.body instanceof FormData ? init.headers : { "Content-Type": "application/json", ...init?.headers },
  });
  const json = await res.json().catch(() => ({}));
  if (res.status === 401) {
    window.location.href = `/admin/login?next=${encodeURIComponent(window.location.pathname)}`;
  }
  if (!res.ok) throw new Error((json as { error?: string }).error || `Request failed (${res.status})`);
  return json as T;
}
