"use client";
import Image from "next/image";
import { useState } from "react";
import { AREAS, villaImage, villaTypes } from "@/lib/content";
import { Icon } from "@/components/Icon";

const fmt = (n: number) => n.toLocaleString("en-IN");

/**
 * Expanding villa cards with East/West toggle.
 * Auto-slide: the gold progress line on the open card drives the timer (animationend);
 * hovering anywhere on the row pauses it.
 */
export function Configurations() {
  const [face, setFace] = useState<"e" | "w">("e");
  const [open, setOpen] = useState(0);
  const faceName = face === "e" ? "East" : "West";

  const goPlan = (key: string) => {
    window.dispatchEvent(new CustomEvent("vana:plan", { detail: key }));
  };

  return (
    <section id="villas" aria-labelledby="villas-title" className="bg-[#FAF7F1] py-[100px] sm:pt-[130px] sm:pb-[120px]">
      <div className="wrap">
        <div className="reveal mb-[46px] flex flex-col items-start gap-[30px] sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-3.5 text-xs uppercase tracking-[0.32em] text-olive">
              <i aria-hidden="true" className="h-0.5 w-5 -rotate-[35deg] bg-gold" />
              Configurations
            </div>
            <h2 id="villas-title" className="h2 mb-0 mt-3.5">
              Three villas. <em>Choose your scale.</em>
            </h2>
          </div>
          <div role="group" aria-label="Facing" className="flex rounded-full border border-line bg-cream p-[5px]">
            {(["e", "w"] as const).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={face === f}
                onClick={() => setFace(f)}
                className={`h-11 rounded-full px-[22px] text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                  face === f ? "bg-ink text-cream" : ""
                }`}
              >
                {f === "e" ? "East" : "West"} facing
              </button>
            ))}
          </div>
        </div>

        <div className="group/row reveal flex flex-col gap-3.5 min-[1101px]:h-[640px] min-[1101px]:flex-row">
          {villaTypes.map((v, i) => {
            const key = `${v.size}${face}`;
            const a = AREAS[key];
            const on = i === open;
            return (
              <article
                key={v.size}
                onClick={() => !on && setOpen(i)}
                aria-label={`Type ${v.type} — ${v.size} sq. yd ${faceName.toLowerCase()} facing villa`}
                className={`relative overflow-hidden rounded-[22px] text-cream transition-[flex,height] duration-[800ms] ease-lux ${
                  on
                    ? "h-[560px] min-[1101px]:h-auto min-[1101px]:flex-[1_1_auto]"
                    : "group/card h-[150px] cursor-pointer min-[1101px]:h-auto min-[1101px]:flex-[0_0_210px]"
                }`}
              >
                <Image
                  src={villaImage(key)}
                  alt={`${v.size} sq. yd ${faceName.toLowerCase()}-facing G+2 villa elevation at Lumbini Vana`}
                  fill
                  sizes={on ? "(max-width: 1100px) 100vw, 800px" : "(max-width: 1100px) 100vw, 210px"}
                  className="object-cover transition-transform duration-[1400ms] ease-lux group-hover/card:scale-105"
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-all duration-600 ${
                    on
                      ? "bg-[linear-gradient(180deg,rgba(20,20,16,.45),rgba(20,20,16,.25)_35%,rgba(20,20,16,.7))]"
                      : "bg-[rgba(30,30,24,.58)]"
                  }`}
                />

                {/* collapsed card */}
                <div className={`transition-opacity duration-400 ${on ? "pointer-events-none opacity-0" : "opacity-100"}`} aria-hidden={on}>
                  <span className="absolute left-[22px] top-7 text-[11px] font-medium uppercase tracking-[0.24em]">Type {v.type}</span>
                  <span className="absolute right-5 top-5 grid size-[38px] place-items-center rounded-full border border-cream/60">
                    <Icon name="ArrowUpRight" className="size-[15px]" strokeWidth={1.4} />
                  </span>
                  <div className="absolute bottom-[22px] left-[22px] right-[22px] min-[1101px]:bottom-auto min-[1101px]:top-[42%]">
                    <b className="num block text-[64px] leading-none">{v.size}</b>
                    <span className="text-[11px] font-medium uppercase tracking-[0.22em]">Sq. yds · G+2</span>
                  </div>
                  <div className="absolute bottom-6 right-[22px] text-right text-[13px] leading-[1.4] min-[1101px]:left-[22px] min-[1101px]:right-auto min-[1101px]:text-left">
                    <span className="num">{fmt(a[3])}</span> sft
                    <br />
                    {v.price}
                  </div>
                </div>

                {/* open card */}
                <div
                  className={`absolute inset-0 flex flex-col p-6 transition-opacity duration-500 sm:px-9 sm:pb-10 sm:pt-9 ${
                    on ? "opacity-100 delay-[250ms]" : "pointer-events-none opacity-0"
                  }`}
                  aria-hidden={!on}
                >
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-cream/90 px-4 py-[9px] text-[11px] font-medium uppercase tracking-[0.2em] text-ink">
                      Type {v.type} · {faceName} facing
                    </span>
                    <span className="rounded-full bg-[rgba(20,20,16,.45)] px-4 py-[9px] text-[11px] font-medium uppercase tracking-[0.2em] backdrop-blur-md">
                      G+2 · Independent
                    </span>
                  </div>
                  <a
                    href="#plans"
                    onClick={(e) => {
                      e.stopPropagation();
                      goPlan(key);
                    }}
                    tabIndex={on ? 0 : -1}
                    className="absolute right-9 top-9 hidden items-center gap-2 rounded-full border border-cream/55 bg-[rgba(20,20,16,.35)] px-[18px] py-[11px] text-[11px] font-medium uppercase tracking-[0.2em] backdrop-blur-md sm:flex"
                  >
                    Floor plan <Icon name="ArrowUpRight" className="size-3.5" strokeWidth={1.4} />
                  </a>

                  <div className="mt-auto flex flex-col items-stretch gap-5 min-[1101px]:flex-row min-[1101px]:items-end min-[1101px]:justify-between min-[1101px]:gap-[30px]">
                    <div>
                      <div className="flex items-end gap-3.5 leading-[.85]">
                        <b className="num text-[96px] tracking-[-0.02em] sm:text-[170px]">{v.size}</b>
                        <span className="pb-[18px] text-xs font-medium tracking-[0.24em]">SQ. YDS</span>
                      </div>
                      <div className="mb-[26px] mt-3.5 font-serif text-2xl font-light italic sm:text-[34px]">
                        G+2 villa · {v.price}
                      </div>
                      <button
                        type="button"
                        data-modal="price"
                        data-unit={v.size}
                        tabIndex={on ? 0 : -1}
                        className="inline-flex h-[62px] items-center gap-[18px] rounded-full bg-cream pl-7 pr-2 text-xs font-medium uppercase tracking-[0.24em] text-ink"
                      >
                        Get price
                        <i className="grid size-[46px] place-items-center rounded-full bg-ink text-cream">
                          <Icon name="ArrowRight" className="size-4" strokeWidth={1.4} />
                        </i>
                      </button>
                    </div>
                    <dl className="mb-1.5 grid w-full grid-cols-3 rounded-2xl border border-cream/30 bg-[rgba(20,20,16,.35)] backdrop-blur-lg min-[1101px]:flex min-[1101px]:w-auto">
                      {[
                        [fmt(a[3]), "Sft built-up"],
                        [fmt(a[0]), "Ground floor sft"],
                        [faceName, "Facing"],
                      ].map(([val, lab], k) => (
                        <div key={lab} className={`flex min-w-0 flex-col px-2.5 py-3 sm:px-6 sm:py-[18px] ${k ? "border-l border-cream/20" : ""}`}>
                          <dt className="order-2 text-[8.5px] font-medium uppercase tracking-[0.14em] opacity-85 sm:whitespace-nowrap sm:text-[10px] sm:tracking-[0.2em]">
                            {lab}
                          </dt>
                          <dd className="num order-1 text-[19px] leading-[1.1] sm:text-[28px]">{val}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                {/* auto-slide progress line — its animationend advances to the next card */}
                {on && (
                  <span
                    key={`${face}-${open}`}
                    aria-hidden="true"
                    onAnimationEnd={() => setOpen((o) => (o + 1) % villaTypes.length)}
                    className="absolute inset-x-0 bottom-0 z-[4] h-[3px] origin-left animate-fill bg-gold-l [animation-duration:5.5s] group-hover/row:[animation-play-state:paused] motion-reduce:hidden"
                  />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
