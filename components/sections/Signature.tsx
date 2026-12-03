"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { signature } from "@/lib/content";

const pad = (n: number) => String(n + 1).padStart(2, "0");

/** Cinematic signature-amenities carousel: crossfade, progress bars, arrows, swipe, 5 s autoplay. */
export function Signature() {
  const [i, setI] = useState(0);
  const [cycle, setCycle] = useState(0); // restarts the progress animation
  const touchX = useRef(0);
  const n = signature.length;

  const go = useCallback(
    (k: number) => {
      setI(((k % n) + n) % n);
      setCycle((c) => c + 1);
    },
    [n],
  );

  useEffect(() => {
    const t = setTimeout(() => go(i + 1), 5000);
    return () => clearTimeout(t);
  }, [i, cycle, go]);

  const [, title, text] = signature[i];

  return (
    <section
      id="sigc"
      aria-labelledby="sigc-title"
      aria-roledescription="carousel"
      className="relative h-[92vh] max-h-[900px] min-h-[680px] overflow-hidden bg-[#0d0e0a] text-center text-[#ede6d6]"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(d) > 40) go(i + (d < 0 ? 1 : -1));
      }}
    >
      <div className="absolute inset-0 after:absolute after:inset-0 after:z-[1] after:bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,.25),rgba(0,0,0,.72))] after:content-['']">
        {signature.map(([src, t], k) => (
          <div
            key={src}
            aria-hidden={k !== i}
            style={{ transition: "opacity 1.2s ease, transform 7s ease" }}
            className={`absolute inset-0 ${
              k === i ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
            }`}
          >
            <Image src={src} alt={`${t} — Lumbini Vana signature amenity`} fill sizes="100vw" className="object-cover" priority={k === 0} />
          </div>
        ))}
      </div>

      {/* Progress bars */}
      <div className="absolute inset-x-[22px] top-24 z-[2] flex gap-2 text-gold-l sm:inset-x-20 sm:top-[110px]">
        {signature.map(([, t], k) => (
          <button
            key={t}
            type="button"
            aria-label={`Show ${t}`}
            aria-current={k === i}
            onClick={() => go(k)}
            className="relative h-0.5 flex-1 cursor-pointer overflow-hidden bg-[rgba(237,230,214,.25)] py-0"
          >
            <i
              key={k === i ? `run-${cycle}` : `idle-${k}`}
              className={`absolute inset-0 origin-left bg-current ${
                k < i ? "scale-x-100" : k === i ? "animate-fill" : "scale-x-0"
              }`}
            />
          </button>
        ))}
      </div>

      <div className="absolute inset-x-0 top-1/2 z-[2] -translate-y-1/2 px-10" aria-live="polite">
        <div className="text-[11px] uppercase tracking-[.3em] text-gold-l">Lumbini Vana · Signature amenities</div>
        <h2 id="sigc-title" className="mt-5 text-[clamp(52px,7vw,104px)] leading-none tracking-[.03em] text-[#f3ead8]!">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-[620px] text-base font-light opacity-[.88]">{text}</p>
      </div>

      <div className="absolute inset-x-[22px] bottom-[46px] z-[2] flex items-center justify-between sm:inset-x-20">
        <button
          type="button"
          aria-label="Previous amenity"
          onClick={() => go(i - 1)}
          className="grid size-[58px] place-items-center rounded-full border border-[rgba(237,230,214,.55)] transition-colors duration-300 hover:bg-[#ede6d6] hover:text-[#0d0e0a]"
        >
          <Icon name="ArrowLeft" className="size-5" strokeWidth={1.3} />
        </button>
        <span className="idx text-xs tracking-[.3em]">
          {pad(i)} — {pad(n - 1)}
        </span>
        <button
          type="button"
          aria-label="Next amenity"
          onClick={() => go(i + 1)}
          className="grid size-[58px] place-items-center rounded-full border border-[rgba(237,230,214,.55)] transition-colors duration-300 hover:bg-[#ede6d6] hover:text-[#0d0e0a]"
        >
          <Icon name="ArrowRight" className="size-5" strokeWidth={1.3} />
        </button>
      </div>
    </section>
  );
}
