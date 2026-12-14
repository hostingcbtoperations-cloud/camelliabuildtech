"use client";

import { useEffect, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "@/components/ui/Icons";

/* -------------------------------------------------------------------------- */
/*  "Leave a Reply" — Adeco jaisa form (sirf neeche ki line wale inputs)      */
/*  NOTE: comment abhi kahin SAVE nahi hota — handleSubmit me apna API /      */
/*  Supabase insert jodo (TODO line dekho).                                    */
/* -------------------------------------------------------------------------- */

const KEY = "comment-author"; // "Save my name..." ke liye browser storage

const label = "block text-[clamp(15px,1.15vw,18px)] font-semibold tracking-[-0.03em] text-[#0b0b0c]";
const field =
  "mt-2 block w-full border-0 border-b border-[#0b0b0c]/70 bg-transparent px-0 pb-3 text-[16px] text-[#0b0b0c] outline-none transition-colors focus:border-brand";

export default function CommentForm({ postSlug }: { postSlug: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [comment, setComment] = useState("");
  const [remember, setRemember] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  // pehle save kiya naam/email wapas bharo
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as { name: string; email: string; website: string } | null;
      if (saved) {
        setName(saved.name);
        setEmail(saved.email);
        setWebsite(saved.website);
        setRemember(true);
      }
    } catch {
      /* storage band ho to kuch nahi */
    }
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      if (remember) localStorage.setItem(KEY, JSON.stringify({ name, email, website }));
      else localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }

    try {
      // TODO: yahan comment save karo, jaise:
      // await supabase.from("comments").insert({ post_slug: postSlug, name, email, website, comment });
      void postSlug;
      setComment("");
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section aria-labelledby="reply-title" className="pt-[clamp(48px,5.5vw,84px)]">
      <h2 id="reply-title" className="text-[clamp(32px,3.2vw,48px)] leading-[1.1] font-bold tracking-[-0.055em] text-[#0b0b0c]">
        Leave a <span className="bg-brand px-[0.08em] text-white">Reply</span>
      </h2>
      <p className="mt-[clamp(14px,1.6vw,24px)] text-[clamp(15px,1.25vw,19px)] tracking-[-0.01em] text-[#5c6068]">
        Your email address will not be published. Required fields are marked *
      </p>

      <form onSubmit={handleSubmit} className="mt-[clamp(28px,3.4vw,52px)]">
        <label className="block">
          <span className={label}>Comment</span>
          <textarea
            required
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className={cn(field, "min-h-[clamp(96px,8vw,124px)] resize-y")}
          />
        </label>

        <div className="mt-[clamp(28px,3.4vw,52px)] grid grid-cols-1 gap-x-[clamp(24px,2.6vw,46px)] gap-y-7 md:grid-cols-3">
          <label className="block">
            <span className={label}>Your Name *</span>
            <input required type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
          </label>
          <label className="block">
            <span className={label}>Email Address *</span>
            <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} />
          </label>
          <label className="block">
            <span className={label}>Your Website</span>
            <input type="url" autoComplete="url" value={website} onChange={(e) => setWebsite(e.target.value)} className={field} />
          </label>
        </div>

        <label className="mt-[clamp(20px,2.2vw,34px)] flex items-start gap-2.5 text-[clamp(14px,1.2vw,18px)] text-[#5c6068]">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="mt-[0.3em] size-4 accent-brand" />
          Save my name, email, and website in this browser for the next time I comment.
        </label>

        <button
          type="submit"
          disabled={status === "sending"}
          className="group mt-[clamp(24px,2.6vw,40px)] inline-flex h-[clamp(52px,4.8vw,74px)] items-stretch border border-[#0b0b0c] text-[#0b0b0c] transition-colors hover:border-brand hover:bg-brand hover:text-white disabled:opacity-60"
        >
          <span className="flex items-center px-[clamp(20px,2vw,30px)] text-[clamp(15px,1.3vw,20px)] font-semibold tracking-[-0.03em]">
            {status === "sending" ? "Posting…" : "Post Comment"}
          </span>
          <span className="grid w-[clamp(50px,4.8vw,74px)] place-items-center border-l border-[#0b0b0c] transition-colors group-hover:border-white/40">
            <ArrowUpRight size={16} strokeWidth={2} />
          </span>
        </button>

        <p aria-live="polite" className="mt-4 text-[15px]">
          {status === "done" && <span className="text-brand">Thank you! Your comment is awaiting moderation.</span>}
          {status === "error" && <span className="text-red-600">Something went wrong. Please try again.</span>}
        </p>
      </form>
    </section>
  );
}