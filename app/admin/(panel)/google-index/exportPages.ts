import type { IndexPage, Summary } from "@/lib/google-index/types";
import { ideasFor } from "./suggest";

/* Google Index & Rank ka export: Excel (.xlsx) aur PDF.
   Libraries sirf Export dabane par load hoti hain, page bhaari nahi hota. */

export type ExportFormat = "xlsx" | "pdf";
export interface ExportInput { rows: IndexPage[]; summary: Summary; filterLabel: string; search: string }

const COMPANY = "Camellia Buildtech";
const TITLE = "Google Index & Rank";
const HEADERS = ["Page", "Google status", "Google says", "Position (28 days)", "Change", "Top keyword", "Keyword position", "Clicks", "Impressions", "Notes", "Priority", "What to do"];

const STATUS: Record<string, string> = { indexed: "Indexed", not_indexed: "Not indexed" };
const statusOf = (p: IndexPage) => STATUS[p.status] ?? "Not checked";
const round = (n: number) => Math.round(n * 10) / 10;
const changeOf = (p: IndexPage) => (p.position === null || p.prev_position === null ? null : round(p.prev_position - p.position));
const pathOf = (url: string) => { const u = new URL(url); return u.pathname + u.search; };
const notesOf = (p: IndexPage) =>
  [p.site_noindex && "noindex tag", !p.in_sitemap && "not in sitemap", p.http_status && p.http_status !== 200 && `HTTP ${p.http_status}`, p.inspect_error && "last check failed"]
    .filter(Boolean).join(", ");
const dateTime = (d: Date) => d.toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

function info({ rows, summary, filterLabel, search }: ExportInput): string[] {
  return [
    `Exported: ${dateTime(new Date())}   |   Last sync: ${summary.lastSync ? dateTime(new Date(summary.lastSync)) : "Never"}`,
    `Filter: ${filterLabel}${search ? `   |   Search: ${search}` : ""}   |   ${rows.length} pages in this file`,
  ];
}
const totals = (s: Summary): [string, number][] => [
  ["All pages", s.total], ["Indexed", s.indexed], ["Not indexed", s.not_indexed], ["Not checked", s.unknown], ["Noindex tag", s.noindex], ["Top 10", s.top10],
];

export async function buildExcel(input: ExportInput): Promise<Blob> {
  const { default: ExcelJS } = await import("exceljs");
  const wb = new ExcelJS.Workbook();
  wb.creator = COMPANY;
  const HEAD = 6; // table ki header row
  const ws = wb.addWorksheet("Pages", {
    views: [{ state: "frozen", ySplit: HEAD }],
    pageSetup: { orientation: "landscape", fitToPage: true, fitToWidth: 1, fitToHeight: 0 },
  });
  [58, 15, 34, 18, 10, 38, 17, 10, 14, 30, 11, 90].forEach((width, i) => { ws.getColumn(i + 1).width = width; });

  ws.getCell("A1").value = `${COMPANY} - ${TITLE}`;
  ws.getCell("A1").font = { bold: true, size: 16 };
  info(input).forEach((line, i) => { ws.getCell(`A${i + 2}`).value = line; });
  ws.getCell("A4").value = totals(input.summary).map(([k, v]) => `${k}: ${v}`).join("   |   ");
  ws.getCell("A4").font = { bold: true };

  const head = ws.getRow(HEAD);
  head.values = HEADERS;
  head.height = 22;
  HEADERS.forEach((_, i) => {
    const c = head.getCell(i + 1);
    c.font = { bold: true, color: { argb: "FFFFFFFF" } };
    c.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF273862" } };
    c.alignment = { vertical: "middle" };
  });

  for (const p of input.rows) {
    const ideas = ideasFor(p);
    const row = ws.addRow([
      { text: pathOf(p.url), hyperlink: p.url }, statusOf(p), p.coverage_state ?? "", p.position === null ? null : round(p.position), changeOf(p),
      p.top_query ?? "", p.top_query_position == null ? null : round(p.top_query_position), p.clicks, p.impressions, notesOf(p),
      ideas[0]?.priority ?? "", ideas.map((i) => `${i.problem}. ${i.fix}`).join(" "),
    ]);
    row.getCell(1).font = { color: { argb: "FF1D4ED8" }, underline: true };
    row.getCell(2).font = { bold: true, color: { argb: p.status === "indexed" ? "FF047857" : p.status === "not_indexed" ? "FFB91C1C" : "FF475569" } };
    [4, 7].forEach((i) => { row.getCell(i).numFmt = "0.0"; });
    row.getCell(5).numFmt = "+0.0;-0.0;0.0";
    [8, 9].forEach((i) => { row.getCell(i).numFmt = "#,##0"; });
  }
  ws.autoFilter = { from: { row: HEAD, column: 1 }, to: { row: HEAD + input.rows.length, column: HEADERS.length } };
  return new Blob([await wb.xlsx.writeBuffer()], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}

/* PDF ka built-in font sirf Latin akshar chhapta hai; Hindi jaise keyword me "?" aayega (Excel me sahi rahega) */
const latin = (s: string) => s.replace(/[\u2010-\u2015]/g, "-").replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[^\x20-\x7e\xa0-\xff]+/g, "?");

export async function buildPdf(input: ExportInput): Promise<Blob> {
  const [{ jsPDF }, { autoTable }] = await Promise.all([import("jspdf"), import("jspdf-autotable")]);
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 12;

  doc.setFont("helvetica", "bold").setFontSize(17).setTextColor(39, 56, 98).text(`${COMPANY} - ${TITLE}`, M, 17);
  doc.setFont("helvetica", "normal").setFontSize(9).setTextColor(90);
  info(input).forEach((line, i) => doc.text(latin(line), M, 23.5 + i * 5));

  const boxes = totals(input.summary);
  const gap = 3;
  const w = (W - M * 2 - gap * (boxes.length - 1)) / boxes.length;
  boxes.forEach(([label, value], i) => {
    const x = M + i * (w + gap);
    doc.setDrawColor(215).rect(x, 33, w, 16);
    doc.setFont("helvetica", "bold").setFontSize(14).setTextColor(20).text(value.toLocaleString("en-IN"), x + 3, 40);
    doc.setFont("helvetica", "normal").setFontSize(8.5).setTextColor(90).text(label, x + 3, 45.5);
  });

  const n = (v: number | null) => (v === null ? "-" : v.toFixed(1));
  autoTable(doc, {
    startY: 54,
    margin: { left: M, right: M, top: 12, bottom: 14 },
    head: [["Page", "Google status", "Position", "Change", "Top keyword", "Clicks", "Impressions"]],
    body: input.rows.map((p) => {
      const c = changeOf(p);
      const notes = notesOf(p);
      return [
        latin(pathOf(p.url)) + (notes ? `\n(${notes})` : ""),
        statusOf(p) + (p.coverage_state ? `\n${latin(p.coverage_state)}` : ""),
        n(p.position),
        c === null ? "-" : `${c > 0 ? "+" : ""}${c.toFixed(1)}`,
        p.top_query ? latin(p.top_query) + (p.top_query_position == null ? "" : ` (#${round(p.top_query_position)})`) : "-",
        p.clicks.toLocaleString("en-IN"),
        p.impressions.toLocaleString("en-IN"),
      ];
    }),
    styles: { font: "helvetica", fontSize: 8, cellPadding: 1.8, overflow: "linebreak", textColor: 30, lineColor: 225, lineWidth: { bottom: 0.1 } },
    headStyles: { fillColor: [39, 56, 98], textColor: 255, fontStyle: "bold" },
    theme: "plain",
    rowPageBreak: "avoid",
    columnStyles: { 0: { cellWidth: 88 }, 1: { cellWidth: 50 }, 2: { cellWidth: 18, halign: "right" }, 3: { cellWidth: 18, halign: "right" }, 5: { cellWidth: 16, halign: "right" }, 6: { cellWidth: 24, halign: "right" } },
    didParseCell: ({ section, column, cell }) => {
      if (section === "head" && [2, 3, 5, 6].includes(column.index)) cell.styles.halign = "right";
      if (section !== "body" || column.index !== 3) return;
      const v = String(cell.raw);
      if (v.startsWith("+")) cell.styles.textColor = [4, 120, 87];
      else if (/^-\d/.test(v)) cell.styles.textColor = [185, 28, 28];
    },
  });

  const count = doc.getNumberOfPages();
  for (let i = 1; i <= count; i++) {
    doc.setPage(i);
    doc.setFont("helvetica", "normal").setFontSize(8).setTextColor(120).text(`Page ${i} of ${count}`, W - M, H - 6, { align: "right" });
  }
  return doc.output("blob");
}

/** File banao aur browser me download karo */
export async function exportPages(format: ExportFormat, input: ExportInput) {
  const blob = format === "xlsx" ? await buildExcel(input) : await buildPdf(input);
  const d = new Date();
  const day = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((v) => String(v).padStart(2, "0")).join("-");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `google-index-${input.filterLabel.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${day}.${format}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
}
