"use client";
import { useState } from "react";
import { legendCode, masterLegend } from "@/lib/content";
import { Icon } from "@/components/Icon";

/** "View full legend · A – AH" toggle. The list is always in the HTML (good for SEO), just hidden until opened. */
export function MasterPlanLegend() {
  const [open, setOpen] = useState(false);
  return (
    <div className="wrap">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="masterplan-legend"
        onClick={() => setOpen((o) => !o)}
        className="mt-9 flex w-full items-center justify-between border-b border-gold-l/25 py-5 text-xs uppercase tracking-[0.24em] text-gold-l"
      >
        <span>View full legend · A – AH</span>
        <Icon name="Plus" className={`size-[18px] transition-transform duration-400 ${open ? "rotate-45" : ""}`} strokeWidth={1.3} />
      </button>
      <ul
        id="masterplan-legend"
        hidden={!open}
        className="mt-5 grid gap-x-9 sm:grid-cols-2 min-[1101px]:grid-cols-4"
      >
        {masterLegend.map((t, i) => (
          <li key={t} className="flex gap-3.5 border-b border-gold-l/15 py-3 text-sm font-light text-cream/85">
            <b className="min-w-6 pt-0.5 text-xs font-normal tracking-[0.06em] text-gold-l">{legendCode(i)}</b>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
