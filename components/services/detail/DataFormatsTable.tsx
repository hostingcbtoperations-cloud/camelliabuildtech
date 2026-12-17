import { cn } from "@/lib/utils";
import { pageContainer } from "@/components/ui/container";
import SplitReveal from "@/components/ui/SplitReveal";
import { bodyText, sectionTitle, sectionY } from "./Typography";
import { tableText } from "./tableText";
 
export interface DataFormatsData {
  title: string;
  text: string;
  columns: [string, string, string, string]; // e.g. Format | Source | Tools | Accepted
  rows: { format: string; source: string; tools: string; accepted: boolean | string }[]; // string = 4th column me text (e.g. Deliverable Formats)
}

const Yes = () => (
  <span className={cn("inline-flex items-center gap-1.5 bg-brand/10 px-3 py-1 font-semibold text-brand", tableText.badge)}>
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
    Yes
  </span>
);

/* Header/Hero jaisa same font: Switzer */
const sectionFont = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,sans-serif]";

/** Formats table: desktop pe table, mobile pe cards */
export default function DataFormatsTable({ data }: { data: DataFormatsData }) {
  const [cFormat, cSource, cTools, cAccepted] = data.columns;
  return (
    <section className={cn(sectionFont, "relative z-2 bg-[#FAF9F6]", sectionY)}>
      <div className={pageContainer}>
        {/* Heading + text: dono CENTER me, ek ke neeche ek */}
        <div className="mx-auto flex max-w-[960px] flex-col items-center gap-y-[clamp(16px,1.6vw,24px)] text-center">
          <SplitReveal text={data.title} className={cn(sectionTitle, "text-center")} />
          <p className={cn("max-w-[720px]", bodyText)}>{data.text}</p>
        </div>

        {/* Desktop table */}
        <div className={cn("mt-[clamp(32px,3.6vw,56px)] overflow-x-auto max-md:hidden")}>
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-navy text-white">
                {[cFormat, cSource, cTools, cAccepted].map((c, i) => (
                  <th
                    key={c}
                    className={cn(
                      tableText.pad,
                      tableText.head,
                      "font-semibold tracking-[0.06em] uppercase",
                      i === 3 && "text-right",
                    )}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.rows.map((r) => (
                <tr key={r.format} className="group border-b border-[#e2e3e6] transition-colors hover:bg-[#f5f9fe]">
                  <td className={cn("relative", tableText.pad)}>
                    <span className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-brand transition-transform duration-300 group-hover:scale-y-100" />
                    <span className={cn("font-bold tracking-[-0.03em] text-brand", tableText.cell)}>{r.format}</span>
                  </td>
                  <td className={cn("font-semibold tracking-[-0.02em] text-[#0b0b0c]", tableText.pad, tableText.cell)}>{r.source}</td>
                  <td className={cn(bodyText, tableText.pad, tableText.cell)}>{r.tools}</td>
                  <td className={cn("text-right", tableText.pad)}>
                    {typeof r.accepted === "string" ? (
                      <span className={cn("font-semibold text-[#0b0b0c]", tableText.cell)}>{r.accepted}</span>
                    ) : r.accepted ? (
                      <Yes />
                    ) : (
                      <span className="text-[#8a93a3]">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 md:hidden">
          {data.rows.map((r) => (
            <li key={r.format} className="border border-[#e6e9ee] border-t-[3px] border-t-brand bg-[#FAF9F6] p-5">
              <div className="flex items-center justify-between gap-3">
                <span className={cn("font-bold tracking-[-0.03em] text-brand", tableText.cardTitle)}>{r.format}</span>
                {r.accepted === true && <Yes />}
              </div>
              <p className={cn("mt-2 font-semibold text-[#0b0b0c]", tableText.cardLead)}>{r.source}</p>
              <p className={cn("mt-1 text-[#5c6068]", tableText.cardText)}>{r.tools}</p>
              {typeof r.accepted === "string" && (
                <p className={cn("mt-1 text-[#0b0b0c]", tableText.cardText)}>
                  <span className="font-semibold">{cAccepted}:</span> {r.accepted}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}