import { cn } from "@/lib/utils";
import { SectionTag } from "@/components/ui/SectionTag";
import { SearchIcon } from "@/components/ui/Icons";

interface InsightsHeaderProps<C extends string> {
  query: string;
  onQueryChange: (q: string) => void;
  categories: readonly C[];
  active: C;
  onCategoryChange: (c: C) => void;
}

export default function InsightsHeader<C extends string>({ query, onQueryChange, categories, active, onCategoryChange }: InsightsHeaderProps<C>) {
  return (
    <section className="border-b border-line-2 bg-blueprint px-(--pad-x) py-14 text-center max-md:py-11">
      <SectionTag variant="compact">Camellia Buildtech Insights &amp; Press</SectionTag>
      <h1 className="mt-[22px] text-[clamp(34px,5vw,64px)] leading-[1.05] font-black tracking-[-0.05em] text-ink-soft">Architectural &amp; Engineering News</h1>
      <p className="mt-[18px] text-base font-medium text-copy">Stay updated with our latest turnkey projects, engineering innovations, and insights.</p>

      <label className="mx-auto mt-8 flex h-11 w-[min(600px,100%)] items-center gap-2.5 border border-line bg-[#FAF9F6] px-4 text-subtle transition-[border-color,box-shadow] duration-250 focus-within:border-brand focus-within:shadow-[0_0_0_3px_rgba(2,149,244,0.12)]">
        <SearchIcon />
        <span className="sr-only">Search articles</span>
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search articles by keyword or author..."
          className="h-full min-w-0 flex-1 border-0 bg-transparent text-sm text-ink outline-0 placeholder:text-subtle"
        />
      </label>

      <div
        role="tablist"
        aria-label="Categories"
        className="mx-auto mt-7 flex max-w-[1040px] flex-wrap justify-center gap-2 max-xs:-mx-(--pad-x) max-xs:flex-nowrap max-xs:justify-start max-xs:overflow-x-auto max-xs:px-(--pad-x) max-xs:pb-1.5"
      >
        {categories.map((c) => {
          const on = c === active;
          return (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => onCategoryChange(c)}
              className={cn(
                "border px-3.5 py-2 text-xs font-semibold tracking-[-0.01em] transition-colors max-xs:shrink-0",
                on ? "border-brand bg-brand text-white" : "border-line bg-[#FAF9F6] text-menu hover:border-brand hover:text-brand",
              )}
            >
              {c}
            </button>
          );
        })}
      </div>
    </section>
  );
}
