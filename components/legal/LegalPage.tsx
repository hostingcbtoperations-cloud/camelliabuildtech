"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Block, LegalDoc } from "./types";
import Header from "../layout/Header";
import Footer from "../layout/Footer";

/* Theme colours (matches the Camellia Buildtech homepage)
   blue:  #1668ff   blue-dark: #0b4fd6
   black: #05070d   ink: #0b0d12   muted: #5b6170   card: #f4f5f7 */

const pad = (n: number) => String(n).padStart(2, "0");

function renderBlock(block: Block, key: number) {
  switch (block.type) {
    case "p":
      return (
        <p key={key} className="mb-4 text-base leading-[1.75] text-[#5b6170]">
          {block.text}
        </p>
      );
    case "h3":
      return (
        <h3 key={key} className="mb-2.5 mt-7 text-[19px] font-bold text-[#0b0d12]">
          {block.text}
        </h3>
      );
    case "note":
      return (
        <p
          key={key}
          className="my-2 mb-4 rounded-md bg-[#f4f5f7] px-5 py-4 text-[15px] leading-relaxed text-[#0b0d12]"
        >
          {block.text}
        </p>
      );
    case "list":
      return (
        <ul key={key} className="mb-5 space-y-3">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="relative pl-7 text-base leading-[1.7] text-[#5b6170] before:absolute before:left-1 before:top-[10px] before:h-2 before:w-2 before:rounded-[2px] before:bg-[#1668ff] before:content-['']"
            >
              {typeof item === "string" ? (
                item
              ) : (
                <>
                  <strong className="font-bold text-[#0b0d12]">{item.label}:</strong>{" "}
                  {item.text}
                </>
              )}
            </li>
          ))}
        </ul>
      );
    case "contact":
      return (
        <div key={key} className="mt-2 rounded-md bg-[#1668ff] p-8 text-white">
          <span className="mb-5 inline-block rounded bg-white/20 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em]">
            Get in touch
          </span>
          <dl className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
            {block.rows.map((row, i) => (
              <div key={i}>
                <dt className="mb-1 text-xs uppercase tracking-[0.06em] text-white/70">
                  {row.label}
                </dt>
                <dd className="break-words text-base font-semibold leading-normal">
                  {row.href ? (
                    <a href={row.href} className="underline underline-offset-[3px] hover:opacity-90">
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      );
  }
}

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  const [active, setActive] = useState(doc.sections[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );
    doc.sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [doc.sections]);

  return (
    <>
    <Header/>
 <main className="bg-white text-[#0b0d12]">
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-[#05070d] pb-16 pt-28 text-white sm:pb-[90px] sm:pt-[140px]">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 80% at 85% 110%, rgba(22,104,255,.55), transparent 60%), radial-gradient(40% 60% at 10% -10%, rgba(22,104,255,.25), transparent 70%), linear-gradient(180deg,#05070d 0%,#071a3d 100%)",
          }}
        />
        <div className="relative mx-auto w-full max-w-[1240px] px-6">
          <nav aria-label="Breadcrumb" className="mb-7 flex gap-2.5 text-sm text-white/60">
            <Link prefetch={false} href="/" className="text-white/85 transition hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span aria-current="page">{doc.title}</span>
          </nav>
          <span className="mb-[18px] inline-block rounded bg-[#1668ff] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em]">
            {doc.eyebrow}
          </span>
          <h1 className="mb-6 text-[42px] font-extrabold leading-none tracking-[-0.03em] sm:text-6xl lg:text-[84px]">
            {doc.title}
          </h1>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 px-4 py-2.5 text-[15px] text-white/75 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#1668ff] shadow-[0_0_0_4px_rgba(22,104,255,0.25)]" />
            Last Updated: {doc.lastUpdated}
          </div>
        </div>
      </section>

      {/* ---------- Body ---------- */}
      <section className="py-14 sm:pb-[100px] sm:pt-20">
        <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-start gap-10 px-6 lg:grid-cols-[300px_1fr] lg:gap-16">
          {/* Table of contents */}
          <aside className="lg:sticky lg:top-[100px]">
            <div className="rounded-md bg-[#f4f5f7] px-5 py-6 lg:max-h-[calc(100vh-140px)] lg:overflow-y-auto">
              <span className="mb-3.5 block text-xs font-bold uppercase tracking-[0.08em] text-[#1668ff]">
                On this page
              </span>
              <ol>
                {doc.sections.map((s, i) => {
                  const isActive = active === s.id;
                  return (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className={`flex items-baseline gap-3 rounded px-2.5 py-[9px] text-sm leading-snug transition-colors ${
                          isActive
                            ? "bg-[#1668ff] font-semibold text-white"
                            : "text-[#5b6170] hover:bg-[#e9ebf0] hover:text-[#0b0d12]"
                        }`}
                      >
                        <span
                          className={`min-w-[18px] text-[11px] font-bold ${
                            isActive ? "text-white/80" : "text-[#9aa0ad]"
                          }`}
                        >
                          {pad(i + 1)}
                        </span>
                        {s.title}
                      </a>
                    </li>
                  );
                })}
              </ol>
            </div>
          </aside>

          {/* Content */}
          <article className="min-w-0">
            <div className="mb-14 rounded-r-md border-l-4 border-[#1668ff] bg-gradient-to-r from-[#1668ff]/[0.06] to-transparent px-7 py-6">
              {doc.intro.map((t, i) => (
                <p key={i} className="mb-3 text-[17px] leading-[1.7] text-[#2a2f3a] last:mb-0">
                  {t}
                </p>
              ))}
            </div>

            {doc.sections.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                className="mb-12 scroll-mt-[100px] border-b border-[#e6e8ee] pb-12 last:mb-0 last:border-b-0"
              >
                <header className="mb-[22px] flex items-center gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded bg-[#1668ff] text-[13px] font-bold text-white">
                    {pad(i + 1)}
                  </span>
                  <h2 className="text-2xl font-extrabold leading-tight tracking-[-0.02em] sm:text-[32px]">
                    {s.title}
                  </h2>
                </header>
                <div className="sm:pl-14">{s.blocks.map((b, j) => renderBlock(b, j))}</div>
              </section>
            ))}
          </article>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="relative overflow-hidden bg-[#05070d] py-[90px] text-white">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background: "radial-gradient(50% 90% at 100% 100%, rgba(22,104,255,.45), transparent 70%)",
          }}
        />
        <div className="relative mx-auto flex w-full max-w-[1240px] flex-wrap items-end justify-between gap-8 px-6">
          <div>
            <span className="mb-[18px] inline-block rounded bg-[#1668ff] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em]">
              Need help?
            </span>
            <h2 className="mb-3.5 text-[32px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[56px]">
              Questions about our <span className="text-[#1668ff]">policies?</span>
            </h2>
            <p className="text-base text-white/70">
              Our team is happy to clarify anything in this document.
            </p>
          </div>
          <a
            href="mailto:support@camelliabuildtech.com"
            className="inline-flex items-center gap-3 rounded bg-[#1668ff] px-[26px] py-4 text-[15px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#0b4fd6]"
          >
            Contact Support <span aria-hidden>↗</span>
          </a>
        </div>
      </section>
    </main>
    <Footer/>
    </>
   
  );
}
