/* Website ki saari tables ka text size + line-height EK jagah se.
   Size badalna ho to sirf yahan badlo. ("!" isliye ki bodyText ke size ko override kare) */
export const tableText = {
  /* desktop table */
  head: "text-[clamp(14px,1.1vw,16px)] leading-[1.5]",
  cell: "text-[clamp(18px,1.5vw,22px)]! leading-[1.6]!",
  pad: "px-[clamp(16px,1.6vw,28px)] py-[clamp(18px,1.6vw,26px)]",
  badge: "text-[clamp(14px,1.05vw,16px)] leading-[1.5]",
  /* mobile cards */
  cardTitle: "text-[21px] leading-[1.4]",
  cardLead: "text-[17px] leading-[1.55]",
  cardText: "text-[16px] leading-[1.7]",
} as const;