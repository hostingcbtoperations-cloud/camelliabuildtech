"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { pageContainer } from "@/components/ui/container";
import { cn } from "@/lib/utils";

// Type-only import — safe inside Client Component
import type { Blog } from "@/lib/api/blogs";

/* ==========================================================
   CONFIGURATION
========================================================== */

const PER_PAGE = 9;

const PLACEHOLDER = "/images/blog-placeholder.webp";

const sectionFont =
  "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/* ==========================================================
   TYPES
========================================================== */

interface InsightsExplorerProps {
  blogs: Blog[];
  error?: string;
}

type CardData = {
  slug: string;
  title: string;
  img: string;
  href: string;
  cat: string;
  date: string;
};

/* ==========================================================
   MAP BLOG DATA TO CARD
========================================================== */

const toCard = (b: Blog): CardData => ({
  slug: b.slug,
  title: b.title,
  img: b.cover_image || PLACEHOLDER,
  href: `/blog/${b.slug}`,
  cat: b.category || "General",
  date: b.created_at,
});

/* ==========================================================
   FORMAT DATE
========================================================== */

const fmtDate = (d: string) => {
  const t = new Date(d);

  return Number.isNaN(t.getTime())
    ? ""
    : t.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      });
};

/* ==========================================================
   GET PAGE NUMBER FROM URL
========================================================== */

function getPageFromUrl(): number {
  if (typeof window === "undefined") {
    return 1;
  }

  const params = new URLSearchParams(window.location.search);

  const page = Number(params.get("page"));

  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

/* ==========================================================
   PAGINATION CHEVRON
========================================================== */

const Chevron = ({ dir }: { dir: "left" | "right" }) => (
  <svg
    viewBox="0 0 24 24"
    width="14"
    height="14"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={dir === "left" ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} />
  </svg>
);

/* ==========================================================
   BLOG CARD
   Existing UI design preserved
========================================================== */

function Card({ a }: { a: CardData }) {
  return (
    <article className="group flex h-full flex-col border-t border-[#e5e5e5] transition-colors duration-300 hover:border-brand">
      {/* Category + Date */}

      <div className="flex items-center justify-between gap-4 px-[clamp(14px,2.1vw,40px)] py-[clamp(16px,1.4vw,26px)] text-[clamp(14px,1vw,18px)] tracking-[-0.02em]">
        <span className="min-w-0 truncate font-medium text-brand">{a.cat}</span>

        <time dateTime={a.date} className="shrink-0 text-[#8d8d8d]">
          {fmtDate(a.date)}
        </time>
      </div>

      {/* Blog Image */}

      <a
        href={a.href}
        className="block aspect-video overflow-hidden bg-[#eef1f5]"
      >
        <img
          src={a.img}
          alt={a.title}
          loading="lazy"
          decoding="async"
          onError={(e) => {
            const img = e.currentTarget;

            // Prevent infinite fallback error loop
            if (img.getAttribute("src") !== PLACEHOLDER) {
              img.src = PLACEHOLDER;
            }
          }}
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </a>

      {/* Blog Title */}

      <h3
        title={a.title}
        className="mt-[clamp(20px,1.8vw,32px)] line-clamp-2 min-h-[2.2em] text-[clamp(24px,2.4vw,46px)] leading-[1.05] font-bold tracking-[-0.055em] text-[#0b0b0c]"
      >
        <a href={a.href} className="transition-colors hover:text-brand">
          {a.title}
        </a>
      </h3>

      {/* Read More */}

      <a
        href={a.href}
        className="mt-auto inline-flex w-fit items-center gap-3 pt-[clamp(20px,1.8vw,32px)] text-[clamp(16px,1.1vw,20px)] font-semibold tracking-[-0.03em] text-[#0b0b0c] transition-colors hover:text-brand"
      >
        Read More
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </a>
    </article>
  );
}

/* ==========================================================
   INSIGHTS EXPLORER

   Blogs are received from Server Component.
   No direct Supabase API call.
========================================================== */

export default function InsightsExplorer({
  blogs = [],
  error = "",
}: InsightsExplorerProps) {
  const [page, setPage] = useState(1);

  const topRef = useRef<HTMLDivElement>(null);

  /* Restore pagination from URL */

  useEffect(() => {
    const syncPage = () => {
      setPage(getPageFromUrl());
    };

    syncPage();

    window.addEventListener("popstate", syncPage);

    return () => {
      window.removeEventListener("popstate", syncPage);
    };
  }, []);

  /* ========================================================
     SORT AND MAP BLOGS
  ======================================================== */

  const list = useMemo(() => {
    return [...blogs]
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      )
      .map(toCard);
  }, [blogs]);

  /* ========================================================
     PAGINATION
  ======================================================== */

  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));

  const current = Math.min(Math.max(page, 1), pages);

  const items = list.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  /* ========================================================
     CHANGE PAGE

     No API request during pagination.
  ======================================================== */

  const go = (p: number) => {
    const nextPage = Math.min(Math.max(p, 1), pages);

    setPage(nextPage);

    const url = new URL(window.location.href);

    if (nextPage > 1) {
      url.searchParams.set("page", String(nextPage));
    } else {
      url.searchParams.delete("page");
    }

    window.history.replaceState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );

    topRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  /* ========================================================
     PAGINATION BUTTON STYLE
  ======================================================== */

  const box =
    "grid size-[clamp(40px,3.1vw,60px)] place-items-center border text-[clamp(15px,1vw,19px)] font-semibold tracking-[-0.02em] transition-colors";

  /* ========================================================
     RENDER
  ======================================================== */

  return (
    <section
      className={cn(
        sectionFont,
        "relative z-2 bg-[#FAF9F6] pt-[clamp(64px,7vw,135px)] pb-[clamp(80px,10vw,200px)]",
      )}
    >
      <div
        ref={topRef}
        className={cn(pageContainer, "scroll-mt-[calc(var(--header-h)+24px)]")}
      >
        {/* Error State */}

        {error ? (
          <div className="border border-[#e5e5e5] px-6 py-16 text-center">
            <p className="text-[20px] font-semibold tracking-[-0.03em] text-[#0b0b0c]">
              Unable to load articles.
            </p>

            <p className="mt-2 text-[15px] text-[#7a7d84]">{error}</p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 bg-brand px-6 py-3 text-[15px] font-semibold text-white hover:bg-brand-dark"
            >
              Try Again
            </button>
          </div>
        ) : items.length === 0 ? (
          /* Empty State */

          <div className="border border-dashed border-[#d5dce5] px-6 py-16 text-center">
            <p className="text-[18px] text-[#5c6068]">No articles found.</p>
          </div>
        ) : (
          <>
            {/* Blog Grid */}

            <div className="grid grid-cols-1 gap-x-[clamp(16px,1.56vw,30px)] gap-y-[clamp(44px,3.3vw,62px)] sm:grid-cols-2 lg:grid-cols-3">
              {items.map((a) => (
                <Card key={a.slug} a={a} />
              ))}
            </div>

            {/* ================= PAGINATION ================= */}

            {pages > 1 && (
              <nav
                aria-label="Pagination"
                className="mt-[clamp(56px,6.8vw,130px)] flex flex-wrap items-center justify-center gap-[clamp(8px,0.8vw,14px)]"
              >
                {/* Previous Page */}

                {current > 1 && (
                  <button
                    type="button"
                    aria-label="Previous page"
                    onClick={() => go(current - 1)}
                    className={cn(
                      box,
                      "border-[#e5e5e5] text-[#0b0b0c] hover:border-brand hover:text-brand",
                    )}
                  >
                    <Chevron dir="left" />
                  </button>
                )}

                {/* Page Numbers */}

                {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    type="button"
                    aria-current={p === current ? "page" : undefined}
                    onClick={() => go(p)}
                    className={cn(
                      box,
                      p === current
                        ? "border-brand bg-brand text-white"
                        : "border-[#e5e5e5] text-[#0b0b0c] hover:border-brand hover:text-brand",
                    )}
                  >
                    {p}
                  </button>
                ))}

                {/* Next Page */}

                {current < pages && (
                  <button
                    type="button"
                    aria-label="Next page"
                    onClick={() => go(current + 1)}
                    className={cn(
                      box,
                      "border-[#e5e5e5] text-[#0b0b0c] hover:border-brand hover:text-brand",
                    )}
                  >
                    <Chevron dir="right" />
                  </button>
                )}
              </nav>
            )}
          </>
        )}
      </div>
    </section>
  );
}
