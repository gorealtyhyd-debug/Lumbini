"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { Icon } from "@/components/Icon";

/** Fixed site header: transparent over the hero, frosted cream glass once scrolled. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled ? "" : undefined}
      className={[
        "group/nav fixed inset-x-0 top-0 z-50 transition-all duration-400 ease-lux",
        // ≤1100: tinted glass bar over the hero
        "max-[1100px]:border-b max-[1100px]:border-cream/14 max-[1100px]:bg-[rgba(20,22,15,.16)] max-[1100px]:backdrop-blur-[12px] max-[1100px]:backdrop-saturate-[1.3]",
        scrolled
          ? "!border-transparent !bg-[rgba(254,251,246,.62)] backdrop-blur-[18px] backdrop-saturate-[1.5] shadow-[0_1px_0_rgba(176,141,87,.22),0_10px_30px_-18px_rgba(35,39,28,.35)]"
          : "",
      ].join(" ")}
    >
      <div
        className={[
          "wrap-wide flex items-center justify-between transition-[height] duration-400 ease-lux",
          scrolled ? "h-[76px]" : "h-[92px]",
          "max-[1100px]:h-[72px]",
        ].join(" ")}
      >
        <a href="#top" aria-label="Lumbini Vana — back to top" className="block">
          <Image
            src="/images/logo-light.png"
            alt="Lumbini Vana — Forest of Tranquility"
            width={900}
            height={385}
            priority
            className={`h-[56px] w-auto max-[640px]:h-[42px] ${scrolled ? "hidden" : "block"}`}
          />
          <Image
            src="/images/logo-dark.png"
            alt=""
            aria-hidden="true"
            width={900}
            height={385}
            className={`h-[46px] w-auto max-[640px]:h-[38px] ${scrolled ? "block" : "hidden"}`}
          />
        </a>

        <nav aria-label="Primary" className="max-[1100px]:hidden">
          <ul className={`flex gap-[34px] text-xs uppercase tracking-[0.2em] ${scrolled ? "text-olive" : "text-cream"}`}>
            {nav.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative block py-1.5 opacity-85 transition-opacity hover:opacity-100 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#enquire"
          className={`btn !h-11 !px-6 !text-[11px] max-[1100px]:!hidden ${scrolled ? "bg-olive text-cream hover:bg-forest" : "btn-solid"}`}
        >
          Enquire now
        </a>

        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-controls="mobile-menu"
          onClick={() => window.dispatchEvent(new CustomEvent("vana:menu"))}
          className={[
            "hidden size-11 place-items-center rounded-full border max-[1100px]:grid",
            scrolled ? "border-olive/30 bg-cream/50 text-olive" : "border-cream/45 bg-cream/8 text-cream",
          ].join(" ")}
        >
          <Icon name="Menu" className="size-5" strokeWidth={1.4} />
        </button>
      </div>
    </header>
  );
}
