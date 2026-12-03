import Image from "next/image";
import { Icon } from "@/components/Icon";
import { clubIcons, clubMosaic, clubWide, img } from "@/lib/content";

export function Clubhouse() {
  return (
    <section id="clubhouse" aria-labelledby="clubhouse-title" className="bg-cream pb-[130px]">
      {/* Full-bleed arrival image */}
      <div className="relative h-[620px] overflow-hidden text-cream sm:h-[680px]">
        <Image
          src={img("b2-club.jpg")}
          alt="Lumbini Vana clubhouse at dusk with landscaped arrival court"
          fill
          sizes="100vw"
          className="object-cover object-[center_80%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(22,25,17,.85)_0%,rgba(22,25,17,.35)_45%,rgba(22,25,17,.15)_100%)]" />
        <div className="wrap absolute inset-x-0 bottom-9 z-[2] flex flex-col items-start gap-10 sm:bottom-16 sm:flex-row sm:items-end sm:justify-between">
          <div className="reveal">
            <div className="eyebrow eyebrow-light">The clubhouse</div>
            <h2 id="clubhouse-title" className="h2 mb-3.5! mt-4! text-cream!">
              Arrive at <em>indulgence.</em>
            </h2>
            <p className="max-w-[520px] font-light opacity-[.88]">
              A sprawling clubhouse becomes the heart of the community — where conversations, connections and moments of pause
              come together in a setting that feels both grand and welcoming.
            </p>
          </div>
          <div className="reveal text-left sm:text-right">
            <b className="num block text-[64px] leading-[.9] text-gold-l sm:text-[96px]">6,270.67</b>
            <span className="mt-3 inline-block text-xs uppercase leading-normal tracking-[.24em]">
              Sq. m
              <br />
              clubhouse
            </span>
          </div>
        </div>
      </div>

      <div className="wrap">
        {/* Clubhouse amenity icons */}
        <ul className="reveal mt-2.5 flex flex-wrap border-b border-line">
          {clubIcons.map((c, i) => (
            <li
              key={c.label}
              className={`flex basis-1/2 flex-col items-center gap-3.5 border-t border-line px-2 py-[30px] text-center sm:basis-1/3 lg:flex-1 lg:basis-0 lg:border-t-0 lg:pb-[30px] lg:pt-[34px] ${
                i === 0 ? "" : "lg:border-l"
              }`}
            >
              <Icon name={c.icon} className="size-[34px] text-gold" strokeWidth={1} />
              <span className="text-[13px] leading-[1.35] text-olive">{c.label}</span>
            </li>
          ))}
        </ul>

        <div className="reveal mb-9 mt-20">
          <div className="eyebrow">Clubhouse amenities</div>
          <h3 className="mt-4 max-w-[880px] text-[34px] leading-[1.05] sm:text-[48px]">
            Morning yoga. An afternoon swim. <em>An evening with friends.</em>
          </h3>
        </div>

        {/* Checkerboard mosaic */}
        <div className="reveal grid auto-rows-[230px] grid-cols-2 lg:auto-rows-[270px] lg:grid-cols-5">
          {clubMosaic.map((t, i) =>
            t.kind === "photo" ? (
              <figure key={i} className="group relative m-0 cursor-zoom-in overflow-hidden" data-lb={t.src} data-lb-alt={t.alt}>
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  sizes="(min-width:1024px) 20vw, 50vw"
                  className="object-cover transition-transform duration-[1200ms] ease-lux group-hover:scale-[1.06]"
                />
              </figure>
            ) : (
              <div key={i} className={`flex flex-col px-7 py-[30px] text-cream ${t.tone === "forest" ? "bg-forest" : "bg-olive"}`}>
                <span className="idx text-[11px] text-gold-l">{t.n}</span>
                <h4 className="mt-auto text-[30px] leading-[1.05] text-cream!">{t.title}</h4>
                <p className="mt-2.5 text-[13.5px] font-light opacity-75">{t.text}</p>
              </div>
            ),
          )}
          {clubWide.map((w) => (
            <figure
              key={w.label}
              className={`group relative m-0 cursor-zoom-in overflow-hidden ${w.span === 2 ? "col-span-2" : "col-span-2 lg:col-span-1"}`}
              data-lb={w.src}
              data-lb-alt={w.label}
            >
              <Image
                src={w.src}
                alt={`Lumbini Vana ${w.label.toLowerCase()}`}
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-[1200ms] ease-lux group-hover:scale-[1.06]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(20,20,14,.72),transparent)] px-[22px] pb-[18px] pt-[50px] text-[11px] uppercase tracking-[.24em] text-cream">
                {w.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
