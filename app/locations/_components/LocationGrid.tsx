"use client";

import { useState, type CSSProperties } from "react";
import Button from "@/components/ui/Button";
import { PLACE_CARD, PlaceCard } from "./ui";

export type GridItem = { name: string; href: string; meta?: string; image?: string; /** Drawing shown when there is no photo. */ artId?: string };

/** Tiles for countries, states or cities. All links stay in the HTML for search engines. */
export default function LocationGrid({
  items,
  featuredCount = items.length,
  allLabel = "View All",
}: {
  items: GridItem[];
  featuredCount?: number;
  allLabel?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ul id="location-grid" className="flex list-none flex-wrap justify-center gap-3 p-0">
        {items.map((item, i) => (
          <li key={item.href} style={{ "--d": `${(i % 4) * 90}ms` } as CSSProperties} className={`cb-up w-full sm:w-[calc(50%-6px)] lg:w-[calc(25%-9px)] ${!open && i >= featuredCount ? "hidden" : ""}`}>
            <div className={`${PLACE_CARD} min-h-[clamp(320px,26vw,480px)]`}>
              <PlaceCard
                small
                href={item.href}
                button="Explore"
                name={item.name}
                text={item.meta}
                picture={
                  item.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <svg className="absolute inset-x-0 bottom-[20%] h-[72%] w-full" aria-hidden="true"><use href={`#${item.artId}`} /></svg>
                  )
                }
              />
            </div>
          </li>
        ))}
      </ul>
      {items.length > featuredCount && (
        <div className="mt-10 flex justify-center">
        <Button
          variant="brand"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="location-grid"
        >
          {open ? "Show Fewer" : `${allLabel} (${items.length})`}
        </Button>
        </div>
      )}
    </>
  );
}