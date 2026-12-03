"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { img, masterPins } from "@/lib/content";
import { Icon } from "@/components/Icon";

const DEFAULT_PIN = masterPins.findIndex((p) => p[0] === "R");

/** Full-bleed master plan with pulsing hotspots and a positioned tooltip card. */
export function MasterPlanStage() {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(DEFAULT_PIN);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);

  const place = useCallback((i: number) => {
    const el = stage.current;
    if (!el) return;
    const p = masterPins[i];
    const W = el.clientWidth;
    const H = el.clientHeight;
    const x = (p[1] / 100) * W;
    const y = (p[2] / 100) * H;
    const tw = 300;
    const th = p[6] ? 290 : 150;
    const left = x + tw + 40 < W ? x + 28 : x - tw - 28;
    const top = Math.max(16, Math.min(H - th - 16, y - th / 2));
    setPos({ left, top });
  }, []);

  useEffect(() => {
    place(active);
    const onResize = () => place(active);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active, place]);

  const p = masterPins[active];

  return (
    <div
      ref={stage}
      className="relative h-[420px] w-full overflow-hidden sm:h-auto sm:aspect-[2600/1118]"
    >
      <Image
        src={img("masterplan.jpg")}
        alt="Lumbini Vana master plan — 174 villa plots, internal streets, clubhouse and amenity zones across 24 acres"
        fill
        sizes="100vw"
        className="object-cover object-[45%_center] sm:object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(35,39,28,.35),transparent_18%,transparent_82%,rgba(35,39,28,.45))]"
      />

      <div className="hidden sm:block">
        {masterPins.map((pin, i) => (
          <button
            key={pin[0]}
            type="button"
            aria-label={`${pin[0]} — ${pin[4]}`}
            aria-pressed={i === active}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            style={{ left: `${pin[1]}%`, top: `${pin[2]}%` }}
            className={`absolute z-[3] -ml-[17px] -mt-[17px] grid size-[34px] place-items-center rounded-full text-[11px] font-medium tracking-[0.02em] shadow-[0_6px_18px_-6px_rgba(0,0,0,.6)] transition-all duration-300 ease-lux before:absolute before:-inset-2 before:animate-pulse-ring before:rounded-full before:border before:border-cream/70 hover:scale-110 hover:bg-gold hover:text-cream ${
              i === active ? "scale-110 bg-gold text-cream" : "bg-cream text-olive"
            }`}
          >
            {pin[0]}
          </button>
        ))}

        {pos && (
          <div
            key={active}
            role="status"
            aria-live="polite"
            style={{ left: pos.left, top: pos.top }}
            className="absolute z-[4] w-[300px] bg-cream text-olive shadow-[0_30px_60px_-20px_rgba(0,0,0,.55)] motion-safe:animate-[fadeUp_.35s_var(--ease-lux)]"
          >
            {p[6] && (
              <div className="relative h-[150px] overflow-hidden">
                <Image src={p[6]} alt={p[4]} fill sizes="300px" className="object-cover" />
              </div>
            )}
            <div className="px-[22px] pb-5 pt-[18px]">
              <span className="text-[10px] uppercase tracking-[0.24em] text-gold">
                {p[0]} · {p[3]}
              </span>
              <h3 className="mb-1.5 mt-1 text-[28px]">{p[4]}</h3>
              <p className="text-[13.5px] font-light leading-normal">{p[5]}</p>
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        data-lb={img("masterplan.jpg")}
        data-lb-alt="Lumbini Vana master plan"
        className="absolute right-6 top-6 z-[3] flex items-center gap-2 rounded-full bg-cream px-[18px] py-[11px] text-[11px] uppercase tracking-[0.2em] text-olive"
      >
        <Icon name="Maximize2" className="size-[15px]" strokeWidth={1.3} />
        Full plan
      </button>

      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
