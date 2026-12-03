"use client";
import { useState } from "react";
import { Icon } from "@/components/Icon";
import { amenitiesAll } from "@/lib/content";

/** "View all 60 amenities" toggle. The list is always in the HTML (good for SEO); it is only visually collapsed. */
export function AmenitiesAllList() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="amenities-all"
        onClick={() => setOpen((o) => !o)}
        className="mt-14 flex w-full items-center justify-between border-y border-line py-[22px] text-xs uppercase tracking-[.24em] text-olive"
      >
        <span>View all 60 amenities</span>
        <Icon name="Plus" className={`size-[18px] transition-transform duration-[400ms] ${open ? "rotate-45" : ""}`} strokeWidth={1.3} />
      </button>
      <div
        id="amenities-all"
        className={`grid-cols-1 gap-[34px] pt-[34px] sm:grid-cols-2 lg:grid-cols-4 ${open ? "grid" : "hidden"}`}
      >
        {Object.entries(amenitiesAll).map(([cat, list]) => (
          <div key={cat}>
            <h3 className="mb-3 text-2xl font-normal">{cat}</h3>
            <ul>
              {list.map(([icon, label], i) => (
                <li key={`${label}-${i}`} className="flex items-center gap-2.5 border-b border-line py-[7px] text-sm font-light">
                  <Icon name={icon} className="size-4 flex-none text-gold" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
