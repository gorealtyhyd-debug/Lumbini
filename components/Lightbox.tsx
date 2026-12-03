"use client";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

/**
 * Global lightbox. Any element with `data-lb="/images/x.jpg"` (and optional `data-lb-alt`)
 * opens it on click — sections don't need to import anything.
 */
export function Lightbox() {
  const [src, setSrc] = useState<string | null>(null);
  const [alt, setAlt] = useState("");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-lb]");
      if (!t) return;
      e.preventDefault();
      setSrc(t.dataset.lb || null);
      setAlt(t.dataset.lbAlt || "");
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSrc(null);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!src) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt || "Image preview"}
      className="fixed inset-0 z-[400] flex items-center justify-center bg-[rgba(18,19,13,.94)] p-4 sm:p-10"
      onClick={(e) => e.target === e.currentTarget && setSrc(null)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="max-h-full max-w-full object-contain" />
      <button
        type="button"
        onClick={() => setSrc(null)}
        aria-label="Close preview"
        className="absolute right-6 top-6 grid size-[52px] place-items-center rounded-full bg-cream text-olive"
      >
        <Icon name="X" className="size-5" strokeWidth={1.4} />
      </button>
    </div>
  );
}
