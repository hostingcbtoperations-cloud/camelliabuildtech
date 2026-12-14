"use client";

import { ArrowUp } from "@/components/ui/Icons";

export default function ScrollTop() {
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed right-5 bottom-5 z-120 grid size-10 place-items-center bg-brand text-white transition hover:-translate-y-[3px] hover:bg-brand-dark"
    >
      <ArrowUp />
    </button>
  );
}
