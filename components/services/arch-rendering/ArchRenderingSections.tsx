import Link from "next/link";
import type { CSSProperties } from "react";
import type { ArchRenderingService as P } from "@/lib/content/services/arch-rendering.types";
import Reveal from "./Reveal";

export function Hero({ hero }: { hero: P["hero"] }) {
  return (
    <section className="relative flex min-h-[600px] items-center overflow-hidden bg-[#081326] text-white">
      <img src={hero.image} alt="" className="absolute inset-0 h-full w-full animate-[arch-zoom_14s_ease-out_both] object-cover motion-reduce:animate-none" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,12,28,0.88),rgba(5,12,28,0.25))]" />
      <div className="relative z-10 mx-auto w-[min(1200px,100%-48px)] pb-[72px] pt-[120px]">
        <h1 className="m-0 max-w-[640px] text-[clamp(38px,5vw,62px)] font-extrabold leading-[1.12] tracking-[-0.03em] animate-[arch-rise_.8s_cubic-bezier(.2,.7,.2,1)_both] motion-reduce:animate-none">{hero.title}</h1>
        <p className="my-5 max-w-[640px] text-[22px] font-bold leading-[1.4] text-[#3cb4ff] [animation-delay:120ms] animate-[arch-rise_.8s_cubic-bezier(.2,.7,.2,1)_both] motion-reduce:animate-none">{hero.highlight}</p>
        <p className="mb-8 mt-0 max-w-[700px] text-base leading-[1.85] text-[#d5dbe7] [animation-delay:240ms] animate-[arch-rise_.8s_cubic-bezier(.2,.7,.2,1)_both] motion-reduce:animate-none">{hero.text}</p>
        <div className="[animation-delay:360ms] animate-[arch-rise_.8s_cubic-bezier(.2,.7,.2,1)_both] motion-reduce:animate-none">
          <Link prefetch={false} href={hero.button.href} className="group/btn inline-flex items-stretch bg-[#0096f5] text-[13px] font-extrabold text-white no-underline transition-colors hover:bg-[#007dd1] uppercase"><span className="px-8 py-[17px]">{hero.button.label}</span><i className="grid w-[52px] place-items-center border-l border-white/30 not-italic transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5">↗</i></Link>
        </div>
      </div>
    </section>
  );
}

export function Why({ data }: { data: P["why"] }) {
  return (
    <section className="py-16 text-[#10182b] lg:py-24 bg-[linear-gradient(180deg,#fff,#f4f9fe)]">
      <div className="mx-auto w-[min(1200px,100%-48px)]">
        <Reveal className="flex items-start justify-between gap-8">
          <h2 className="m-0 font-extrabold leading-[1.15] tracking-tight text-[clamp(32px,4.2vw,52px)] max-w-[860px]">{data.title}</h2>
          <svg className="hidden w-[130px] shrink-0 fill-none stroke-[#10182b] [stroke-width:.7] sm:block" viewBox="0 0 100 52" aria-hidden="true">
            <path pathLength="1" className="[stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] delay-300 duration-[1800ms] group-data-[shown=true]/reveal:[stroke-dashoffset:0] motion-reduce:[stroke-dashoffset:0] motion-reduce:transition-none" d="M1 1H99V51M61 1V49L1 25L61 1M31 13Q38 25 31 37" />
          </svg>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 140}>
              <h3 className="m-0 mb-3 text-[17px] font-extrabold leading-snug">{item.title}</h3>
              <p className="m-0 mb-4 text-sm leading-[1.8] text-[#556075]">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Portfolio({ data }: { data: P["portfolio"] }) {
  return (
    <section className="bg-[#0f172b] py-16 text-white lg:py-24">
      <div className="mx-auto w-[min(1200px,100%-48px)]">
        <Reveal className="text-center">
          <h2 className="m-0 font-extrabold leading-[1.15] tracking-tight text-[clamp(32px,4.2vw,52px)] mx-auto max-w-[700px]">{data.title}</h2>
          <p className="mx-auto mb-0 mt-4 max-w-[640px] text-[15px] leading-[1.7] text-[#64748b]">{data.text}</p>
        </Reveal>
        <div className="mt-14 grid grid-cols-12 gap-[22px]">
          {data.items.map((item, i) => {
            const inner = (
              <>
                <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 top-[45%] bg-[linear-gradient(transparent,rgba(4,10,22,0.88))]" />
                {item.badge && <span className="absolute left-3.5 right-3.5 top-3.5 z-10 w-fit bg-[rgba(15,18,24,0.65)] px-3.5 py-2 text-[11px] font-semibold backdrop-blur-sm">{item.badge}</span>}
                <span className="absolute bottom-5 left-5 right-[72px] z-10">
                  <small className="block text-[11px] font-extrabold uppercase text-[#3cb4ff]">{data.label}</small>
                  <strong className="mt-1 block truncate text-base">{item.title}</strong>
                </span>
                {item.href && <span className="absolute bottom-5 right-5 z-10 grid h-9 w-9 translate-y-2.5 place-items-center bg-[#FAF9F6]/20 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">↗</span>}
              </>
            );
            return (
              <Reveal key={i} delay={(i % 3) * 110} className="col-span-12 sm:col-span-6 lg:[grid-column:span_var(--span)/span_var(--span)]" style={{ "--span": item.span } as CSSProperties}>
                {item.href
                  ? <Link prefetch={false} href={item.href} className="group relative m-0 block h-80 overflow-hidden text-white lg:h-[420px]">{inner}</Link>
                  : <figure className="group relative m-0 block h-80 overflow-hidden text-white lg:h-[420px]">{inner}</figure>}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Trusted({ data }: { data: P["trusted"] }) {
  if (!data.logos.length) return null;
  return (
    <section className="py-16 text-[#10182b] lg:py-24 bg-[radial-gradient(ellipse_at_center,#dcefff,#fff_68%)]">
      <div className="mx-auto w-[min(1200px,100%-48px)]">
        <h2 className="m-0 font-extrabold leading-[1.15] tracking-tight text-[clamp(28px,3.4vw,40px)] text-center">{data.title}</h2>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-16 gap-y-9">
          {data.logos.map((logo, i) => (
            <Reveal key={logo.name} delay={i * 40}><img src={logo.image} alt={logo.name} loading="lazy" className="h-[34px] w-auto max-w-[150px] object-contain grayscale transition hover:-translate-y-1 hover:grayscale-0" /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About({ data }: { data: P["about"] }) {
  return (
    <section className="py-16 text-[#10182b] lg:py-24 bg-[#FAF9F6]">
      <div className="mx-auto w-[min(1200px,100%-48px)]">
        <Reveal><h2 className="m-0 font-extrabold leading-[1.15] tracking-tight text-[clamp(32px,4.2vw,52px)] max-w-[760px]">{data.title}</h2></Reveal>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2">
          {data.columns.map((paragraphs, i) => (
            <Reveal key={i} delay={i * 150} className={i === 0 ? "sm:pr-12" : "sm:border-l sm:border-[#e8ecf2] sm:pl-12"}>
              {paragraphs.map((text) => <p key={text} className="m-0 mb-4 text-sm leading-[1.8] text-[#556075]">{text}</p>)}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* x / y positions (%) of the names around the big title */
const SPOTS = [[8, 6], [29, 1], [67, 6], [83, 31], [14, 74], [36, 84], [70, 80]] as any;

export function Testimonials({ data }: { data: P["testimonials"] }) {
  if (!data.people.length) return null;
  return (
    <section className="py-16 text-[#10182b] lg:py-24 bg-[radial-gradient(ellipse_at_center,#dcefff,#fff_68%)]">
      <div className="mx-auto w-[min(1200px,100%-48px)]">
        <Reveal><h2 className="m-0 text-balance text-center text-[clamp(52px,11vw,150px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[rgba(16,24,43,0.06)]">{data.title}</h2></Reveal>
        <ul className="m-0 mt-6 grid list-none gap-5 p-0 sm:relative sm:mt-0 sm:block sm:h-[260px]">
          {data.people.map((person, i) => {
            const [x, y] = SPOTS[i % SPOTS.length];
            return (
              <li key={i} tabIndex={0} className="group max-w-[240px] animate-[arch-float_6s_ease-in-out_infinite] cursor-default hover:z-10 hover:[animation-play-state:paused] focus:z-10 focus:[animation-play-state:paused] motion-reduce:animate-none sm:absolute sm:left-[var(--x)] sm:top-[var(--y)]" style={{ "--x": `${x}%`, "--y": `${y}%`, animationDelay: `${-i * 0.9}s` } as CSSProperties}>
                <strong className="block text-sm transition-colors group-hover:text-[#0096f5]">{person.name}</strong>
                <span className="block text-[11px] text-[#64748b]">{person.role}</span>
                {person.quote && (
                  <q className="mt-2 block text-xs leading-relaxed sm:pointer-events-none sm:absolute sm:left-0 sm:top-full sm:w-[260px] sm:translate-y-2 sm:bg-[#FAF9F6] sm:p-3.5 sm:opacity-0 sm:shadow-[0_12px_32px_rgba(16,24,43,0.14)] sm:transition sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus:translate-y-0 sm:group-focus:opacity-100">
                    {person.quote}
                  </q>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function RelatedServices({ data }: { data: P["related"] }) {
  if (!data) return null;
  return (
    <section className="bg-[linear-gradient(180deg,#0f345f,#0b1a33_55%,#060e1c)] py-16 text-white lg:py-24">
      <div className="mx-auto w-[min(1200px,100%-48px)]">
        <Reveal className="text-center">
          <h2 className="m-0 font-extrabold leading-[1.15] tracking-tight text-[clamp(28px,3.4vw,40px)]">{data.title}</h2>
          <p className="mx-auto mb-0 mt-4 max-w-[640px] text-[15px] leading-[1.7] text-[#9fb0c9]">{data.text}</p>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 120} className="h-full">
              <Link prefetch={false} href={item.href} className="group flex h-full flex-col text-inherit no-underline transition duration-300 hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(0,0,0,0.18)] bg-[#1b273c]">
                <span className="relative block h-[220px] overflow-hidden"><img src={item.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]" /></span>
                <span className="flex flex-1 flex-col p-6">
                  <h3 className="m-0 mb-3 text-[17px] font-extrabold leading-snug">{item.title} <em className="not-italic text-[#8090a8]">↗</em></h3>
                  <p className="m-0 mb-5 flex-1 text-[13px] leading-[1.75] text-[#97a6bd]">{item.text}</p>
                  <b className="border-t border-white/10 pt-4 text-[11px] uppercase text-[#3cb4ff]">Learn more ›</b>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Matters({ data }: { data: P["matters"] }) {
  return (
    <section className="py-16 text-[#10182b] lg:py-24 bg-[#FAF9F6]">
      <div className="mx-auto w-[min(1200px,100%-48px)]">
        <Reveal className="text-center">
          <h2 className="m-0 font-extrabold leading-[1.15] tracking-tight text-[clamp(28px,3.4vw,40px)] mx-auto max-w-[700px]">{data.title}</h2>
          <p className="mx-auto mb-0 mt-4 max-w-[640px] text-[15px] leading-[1.7] text-[#64748b]">{data.text}</p>
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-[870px] grid-cols-1 gap-[22px] sm:grid-cols-2">
          {[data.challenge, data.answer].map((box, i) => (
            <Reveal key={box.title} delay={i * 160} className={`border p-[30px] text-[13px] leading-[1.85] ${i === 0 ? "border-[#fdeeb8] bg-[#fffbea] text-[#8a4b12]" : "border-[#d3eafd] bg-[#f0f8ff] text-[#14578a]"}`}>
              <h3 className="m-0 mb-3 text-[17px] font-extrabold leading-snug">
                <span className={`mr-2 inline-block h-[9px] w-[9px] ${i === 0 ? "bg-[#f59e0b]" : "bg-[#0096f5]"}`} />
                {box.title}
              </h3>
              <p className="m-0">{box.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Latest({ data }: { data: P["latest"] }) {
  return (
    <section className="py-16 text-[#10182b] lg:py-24 bg-[#FAF9F6]">
      <div className="mx-auto w-[min(1200px,100%-48px)]">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="m-0 font-extrabold leading-[1.15] tracking-tight text-[clamp(28px,3.4vw,40px)] max-w-[480px]">{data.title}</h2>
            <p className="m-0 mb-4 text-sm leading-[1.8] text-[#556075] mt-3.5 max-w-[640px]">{data.text}</p>
          </div>
          <Link prefetch={false} href={data.button.href} className="border border-[#dfe4ec] px-[22px] py-[13px] text-xs font-extrabold uppercase text-[#10182b] no-underline transition hover:bg-[#10182b] hover:text-white">{data.button.label} →</Link>
        </Reveal>
        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 120} className="h-full">
              <Link prefetch={false} href={item.href} className="group flex h-full flex-col text-inherit no-underline transition duration-300 hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(0,0,0,0.18)] border border-[#e8ecf2] bg-[#FAF9F6] hover:border-[#8ed0ff]">
                <span className="relative block h-[220px] overflow-hidden">
                  <img src={item.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]" />
                  <span className="absolute right-3 top-3 bg-[#FAF9F6] px-2.5 py-1 text-[10px] font-extrabold uppercase text-[#10182b]">{item.tag}</span>
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <time className="mb-3 text-[11px] text-[#8590a5]">{item.date}</time>
                  <h3 className="m-0 mb-3 text-[17px] font-extrabold leading-snug transition-colors group-hover:text-[#0096f5]">{item.title}</h3>
                  <p className="m-0 mb-5 flex-1 text-[13px] leading-[1.75] text-[#556075]">{item.text}</p>
                  <b className="flex justify-between border-t border-[#e8ecf2] pt-4 text-[11px] uppercase group-hover:text-[#0096f5]"><span>Read article</span><span>↗</span></b>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
