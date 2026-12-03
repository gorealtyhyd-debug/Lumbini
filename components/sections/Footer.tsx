import Image from "next/image";
import { nav } from "@/lib/content";
import { site } from "@/lib/site";

const explore = [
  { href: "#overview", label: "Overview" },
  { href: "#masterplan", label: "Master plan" },
  { href: "#villas", label: "Configurations" },
  { href: "#plans", label: "Floor plans" },
  ...nav.filter((l) => ["#clubhouse", "#amenities", "#gallery", "#location"].includes(l.href)),
];

/** Image-backed footer. No phone numbers or email addresses by design. */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest pt-[110px] pb-[34px] text-sm font-light text-cream/80">
      <Image src="/images/b2-avenue.jpg" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 z-[1] bg-[linear-gradient(0deg,rgba(18,20,14,.96)_40%,rgba(18,20,14,.62))]" />

      <div className="wrap relative z-[2]">
        <div className="grid grid-cols-[1.5fr_1fr_1.1fr] gap-[60px] border-b border-cream/16 pb-[60px] max-[1100px]:grid-cols-2 max-[640px]:grid-cols-1 [&>*]:min-w-0">
          <div>
            <a href="#top" aria-label="Lumbini Vana — back to top" className="inline-block">
              <Image
                src="/images/logo-light.png"
                alt="Lumbini Vana — Forest of Tranquility"
                width={900}
                height={385}
                className="h-[84px] w-auto max-[640px]:h-[66px]"
              />
            </a>
            <p className="mt-[30px] font-serif text-[56px] font-light leading-[1.02] text-cream max-[640px]:text-[42px]">
              Coming home <em>to the forest.</em>
            </p>
            <a href="#enquire" className="btn btn-solid mt-7">Enquire now</a>
          </div>

          <nav aria-label="Footer">
            <h2 className="mb-4 font-sans text-[11px] font-normal uppercase tracking-[0.26em] !text-gold-l">Explore</h2>
            <ul>
              {explore.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="block leading-[2.1] transition-colors hover:text-cream">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 font-sans text-[11px] font-normal uppercase tracking-[0.26em] !text-gold-l">Site</h2>
            <address className="not-italic">
              Lumbini Vana, Kollur, Hyderabad, Telangana – 502 300
            </address>
            <h2 className="mt-[26px] mb-4 font-sans text-[11px] font-normal uppercase tracking-[0.26em] !text-gold-l">
              Corporate office
            </h2>
            <address className="not-italic">
              {site.developer.name}, {site.developer.office}
            </address>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-[30px] pt-6 text-xs tracking-[0.05em]">
          <span>© {new Date().getFullYear()} {site.developer.name} · TG RERA {site.rera}</span>
          <span>HMDA No. {site.hmda}</span>
        </div>
        <p className="mt-[18px] text-[11.5px] leading-relaxed opacity-55">{site.disclaimer}</p>
      </div>
    </footer>
  );
}
