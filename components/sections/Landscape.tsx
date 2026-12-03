import Image from "next/image";
import { Icon } from "@/components/Icon";
import { img, landscape } from "@/lib/content";

export function Landscape() {
  return (
    <section aria-labelledby="landscape-title" className="grid grid-cols-1 bg-sand lg:grid-cols-2">
      <div className="relative min-h-[420px] min-w-0 overflow-hidden lg:min-h-[760px]">
        <Image
          src={img("boulevard.jpg")}
          alt="12-metre tree-lined canopy boulevard inside Lumbini Vana"
          fill
          sizes="(min-width:1024px) 50vw, 100vw"
          className="object-cover"
        />
        <div className="absolute bottom-[34px] left-[34px] bg-cream px-[26px] py-5">
          <b className="num block text-[46px] leading-none text-[var(--color-forest)]">12m</b>
          <span className="block text-[11px] uppercase tracking-[.2em]">Canopy boulevard</span>
        </div>
      </div>
      <div className="reveal min-w-0 px-6 py-10 sm:px-10 sm:py-[70px] lg:px-20 lg:py-[110px]">
        <div className="eyebrow">Landscape</div>
        <h2 id="landscape-title" className="h2">
          From city noise to <em>canopy boulevards.</em>
        </h2>
        <p className="lead mb-6">
          Designed as a living, evolving landscape — cooler avenues, greener views and quiet pockets to pause, wander and
          reconnect.
        </p>
        <ul>
          {landscape.map((l) => (
            <li key={l.title} className="grid grid-cols-[44px_1fr] gap-[18px] border-b border-line py-5">
              <Icon name={l.icon} className="size-7 text-gold" />
              <div>
                <h3 className="font-sans text-base font-normal tracking-[.02em] text-ink">{l.title}</h3>
                <p className="text-[14.5px] font-light">{l.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
