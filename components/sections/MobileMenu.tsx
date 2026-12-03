"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { site } from "@/lib/site";
import { Icon } from "@/components/Icon";

/** Phone/tablet menu — cinematic photo with a frosted glass panel. Opened by the "vana:menu" event. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onClose = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("vana:menu", onOpen);
    window.addEventListener("vana:menu-close", onClose);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("vana:menu", onOpen);
      window.removeEventListener("vana:menu-close", onClose);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [open]);

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open}
      className={[
        "fixed inset-0 z-[250] text-cream transition-[opacity,visibility] duration-500 ease-lux min-[1101px]:hidden",
        open ? "visible opacity-100" : "invisible opacity-0",
      ].join(" ")}
    >
      <div className="absolute inset-0 overflow-hidden after:absolute after:inset-0 after:bg-[linear-gradient(180deg,rgba(15,17,11,.55),rgba(15,17,11,.2)_40%,rgba(15,17,11,.72))]">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          sizes="100vw"
          className={`object-cover transition-transform duration-[1400ms] ease-lux ${open ? "scale-100" : "scale-[1.08]"}`}
        />
      </div>

      <div className="absolute inset-x-[22px] top-[22px] z-[3] flex items-center justify-between min-[600px]:inset-x-[60px] min-[600px]:top-10">
        <Image src="/images/logo-light.png" alt="Lumbini Vana" width={900} height={385} className="h-10 w-auto min-[600px]:h-[52px]" />
        <button
          type="button"
          onClick={close}
          aria-label="Close menu"
          className="grid size-[46px] place-items-center rounded-full border border-cream/50 bg-cream/10 backdrop-blur-[6px]"
        >
          <Icon name="X" className="size-5" strokeWidth={1.3} />
        </button>
      </div>

      <div
        className={[
          "absolute inset-x-3.5 top-24 bottom-4 z-[3] flex flex-col overflow-y-auto rounded-[26px] border border-cream/28 bg-cream/12 px-[22px] pt-6 pb-5 backdrop-blur-[18px] backdrop-saturate-[1.2] transition-transform duration-700 ease-lux",
          "min-[600px]:inset-x-[60px] min-[600px]:top-[140px] min-[600px]:bottom-[50px] min-[600px]:p-10",
          open ? "translate-y-0" : "translate-y-6",
        ].join(" ")}
      >
        <p className="text-[10px] uppercase tracking-[0.3em] text-gold-l">Lumbini Vana · Explore</p>
        <nav aria-label="Mobile" className="mt-3">
          <ul className="grid min-[600px]:grid-cols-2 min-[600px]:gap-x-[50px]">
            {nav.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={close}
                  style={{ transitionDelay: open ? `${0.12 + i * 0.05}s` : "0s" }}
                  className={[
                    "flex items-baseline justify-between border-b border-cream/14 py-2 font-serif text-[32px] font-light leading-[1.15] text-cream transition-[opacity,transform,color] duration-500 ease-lux hover:text-gold-l hover:italic active:italic",
                    "min-[600px]:py-3 min-[600px]:text-[44px]",
                    open ? "translate-y-0 opacity-100" : "translate-y-2.5 opacity-0",
                  ].join(" ")}
                >
                  {l.label}
                  <span className="idx text-[10px] not-italic text-gold-l">{String(i + 1).padStart(2, "0")}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto flex max-w-[520px] gap-2 pt-[22px]">
          <button type="button" data-modal="enquire" className="btn h-[50px] flex-1 bg-cream px-3 text-olive">
            Enquire now
          </button>
          <button type="button" data-modal="brochure" className="btn h-[50px] flex-1 border border-cream/50 bg-cream/8 px-3 text-cream">
            Brochure
          </button>
        </div>
        <p className="mt-3.5 text-center text-[10px] uppercase tracking-[0.2em] opacity-70">
          TG RERA {site.rera} · Kollur, Hyderabad
        </p>
      </div>
    </div>
  );
}
