"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AREAS, planImage, villaImage } from "@/lib/content";
import { Icon } from "@/components/Icon";

const fmt = (n: number) => n.toLocaleString("en-IN");
const SIZES = ["267", "350", "450"] as const;
const LEVELS = ["Ground floor", "First floor", "Second floor"];

/** Elevation + plan viewer. Also responds to `vana:plan` events from the configuration cards. */
export function FloorPlans() {
  const [key, setKey] = useState("267e");
  const size = key.slice(0, 3);
  const face = key[3] as "e" | "w";
  const faceName = face === "e" ? "East" : "West";
  const a = AREAS[key];

  useEffect(() => {
    const onPlan = (e: Event) => {
      const k = (e as CustomEvent<string>).detail;
      if (k && AREAS[k]) setKey(k);
    };
    window.addEventListener("vana:plan", onPlan);
    return () => window.removeEventListener("vana:plan", onPlan);
  }, []);

  return (
    <section id="plans" aria-labelledby="plans-title" className="bg-sand py-[100px] sm:py-[130px]">
      <div className="wrap grid items-start gap-14 min-[1101px]:grid-cols-[1fr_1.15fr]">
        <div className="reveal min-w-0">
          <div className="eyebrow">Floor plans</div>
          <h2 id="plans-title" className="h2">
            Ground floor mornings. <em>Terrace evenings.</em>
          </h2>
          <p className="lead">Pick a plot size and facing to see the elevation and its three floors.</p>

          <div role="group" aria-label="Plot size" className="mt-7 flex flex-wrap gap-1.5">
            {SIZES.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                onClick={() => setKey(s + face)}
                className={`h-[46px] rounded-full border px-6 text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
                  size === s ? "border-olive bg-olive text-cream" : "border-line hover:border-olive"
                }`}
              >
                <span className="num">{s}</span> Sq. Yds
              </button>
            ))}
          </div>

          <div role="group" aria-label="Facing" className="mt-3.5 flex w-max border border-olive">
            {(["e", "w"] as const).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={face === f}
                onClick={() => setKey(size + f)}
                className={`px-[26px] py-[13px] text-[11px] uppercase tracking-[0.2em] transition-colors ${
                  face === f ? "bg-olive text-cream" : ""
                }`}
              >
                {f === "e" ? "East" : "West"} facing
              </button>
            ))}
          </div>

          <div className="relative mt-[30px] h-[360px] overflow-hidden">
            <Image
              key={`el-${key}`}
              src={villaImage(key)}
              alt={`Elevation of the ${size} sq. yd ${faceName.toLowerCase()}-facing G+2 villa`}
              fill
              sizes="(max-width: 1100px) 100vw, 560px"
              className="object-cover"
            />
            <small className="absolute left-[18px] top-[18px] bg-cream/95 px-3.5 py-2 text-[10px] uppercase tracking-[0.22em]">
              {faceName} facing · <span className="num">{size}</span> sq. yds villa
            </small>
          </div>
        </div>

        <div className="reveal min-w-0 border border-line bg-cream p-5 sm:p-[30px]">
          <button
            type="button"
            data-lb={planImage(key)}
            data-lb-alt={`${size} sq. yd ${faceName.toLowerCase()}-facing floor plan`}
            className="relative block w-full cursor-zoom-in bg-white"
          >
            <Image
              key={`fp-${key}`}
              src={planImage(key)}
              alt={`Floor plan of the ${size} sq. yd ${faceName.toLowerCase()}-facing villa — ground, first and second floor`}
              width={2000}
              height={825}
              sizes="(max-width: 1100px) 100vw, 640px"
              className="h-auto w-full"
            />
            <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-olive px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] text-cream">
              <Icon name="Maximize2" className="size-[13px]" strokeWidth={1.3} />
              Tap to enlarge
            </span>
          </button>

          <dl className="mt-[22px] grid border-t border-line sm:grid-cols-3">
            {LEVELS.map((l, i) => (
              <div key={l} className={`flex flex-col pt-4 ${i ? "sm:border-l sm:border-line sm:pl-5" : ""}`}>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-gold">{l}</dt>
                <dd className="text-ink">
                  <span className="num text-[26px]">{fmt(a[i])}</span>
                  <small className="ml-1 text-xs tracking-[0.1em] text-olive">sq. ft.</small>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-[22px] flex items-baseline justify-between border-t border-line pt-[18px]">
            <span className="text-xs uppercase tracking-[0.22em]">Total built-up</span>
            <b className="num text-[36px] leading-none text-ink sm:text-[46px]">{fmt(a[3])} sq. ft.</b>
          </div>

          <button
            type="button"
            data-modal="plans"
            className="btn btn-dark mt-[26px] h-auto min-h-[50px] whitespace-normal py-3 text-center"
          >
            Request detailed plans
          </button>
        </div>
      </div>
    </section>
  );
}
