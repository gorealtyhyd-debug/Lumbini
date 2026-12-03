import { marquee } from "@/lib/content";

export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div aria-hidden="true" className="overflow-hidden border-b border-black/10 bg-olive py-5 text-gold-l">
      <div className="flex w-max animate-marquee gap-[46px] text-[13px] uppercase tracking-[0.3em] motion-reduce:animate-none">
        {items.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-[46px] after:size-1.5 after:rotate-45 after:border after:border-gold-l after:content-['']"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
