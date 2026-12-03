import { site } from "@/lib/site";
import { schools, travelTimes } from "@/lib/content";
import { Icon } from "@/components/Icon";

export function Location() {
  return (
    <section id="location" aria-labelledby="location-title" className="bg-olive-d py-20 text-cream md:py-[130px]">
      <div className="wrap">
        <div className="reveal mb-10 flex flex-col items-start justify-between gap-6 md:mb-[60px] md:flex-row md:items-end md:gap-10">
          <div className="min-w-0">
            <div className="eyebrow eyebrow-light">Location</div>
            <h2 id="location-title" className="h2 text-cream">
              Where tranquility <em>meets connectivity.</em>
            </h2>
          </div>
          <p className="lead min-w-0 text-cream/75 md:max-w-[440px]">
            Kollur, in Hyderabad’s fast-growing western corridor — 2.5 minutes from ORR Kollur Exit 2, with schools, SEZs and the
            Financial District close by.
          </p>
        </div>

        <div className="reveal border border-gold-l/30 bg-black/[.14] p-2.5">
          <iframe
            title="Map showing Lumbini Vana at Kollur, Hyderabad"
            src={site.geo.embedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[360px] w-full border-0 saturate-[.85] md:h-[470px]"
          />
          <div className="flex flex-col items-start justify-between gap-3 px-2 pb-1.5 pt-4 text-[13px] font-light text-cream/70 sm:flex-row sm:items-center sm:gap-5">
            <span>Lumbini Vana · Kollur, Hyderabad, Telangana 502 300</span>
            <a
              href={site.geo.mapsUrl}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-2 whitespace-nowrap text-xs uppercase tracking-[0.18em] text-gold-l transition-colors hover:text-cream"
            >
              Open in Google Maps <Icon name="ExternalLink" className="size-3.5" strokeWidth={1.4} />
            </a>
          </div>
        </div>

        <div className="mt-11 grid items-start gap-14 min-[1101px]:grid-cols-[1.5fr_1fr]">
          <ul className="reveal grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3" aria-label="Drive times from Lumbini Vana">
            {travelTimes.map((t) => (
              <li
                key={t.place}
                className="flex min-w-0 items-center gap-2.5 border border-gold-l/[.26] px-3 py-3.5 transition-colors hover:border-gold-l hover:bg-cream/[.06] sm:gap-3.5 sm:px-5 sm:py-[18px]"
              >
                <b className="num min-w-11 text-[32px] leading-none text-gold-l sm:min-w-16 sm:text-[40px]">{t.min}</b>
                <span className="min-w-0 text-[13px] leading-[1.3]">
                  <small className="block text-[10px] uppercase tracking-[0.22em] opacity-65">min</small>
                  {t.place}
                </span>
              </li>
            ))}
          </ul>

          <div className="reveal min-w-0">
            <h3 className="border-b border-gold-l/25 pb-3.5 font-sans text-[11px] font-normal uppercase tracking-[0.26em] text-gold-l">
              Nearby schools &amp; institutions
            </h3>
            <ul>
              {schools.map((s) => (
                <li key={s.place} className="flex justify-between gap-5 border-b border-gold-l/15 py-3.5 text-sm font-light">
                  <span>{s.place}</span>
                  <b className="num whitespace-nowrap text-[15px] font-normal! text-gold-l">{s.min}</b>
                </li>
              ))}
            </ul>
            <address className="mt-7 flex items-start gap-3 text-[13px] font-light not-italic leading-relaxed text-cream/60">
              <Icon name="MapPin" className="mt-0.5 size-4 flex-none text-gold-l" strokeWidth={1.3} />
              <span>
                {site.name}, {site.geo.locality}, {site.geo.district} District, {site.geo.city}, {site.geo.region} {site.geo.postalCode}, India
              </span>
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}
