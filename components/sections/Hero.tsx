import Image from "next/image";
import { heroStats } from "@/lib/content";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className={[
        "relative flex h-screen min-h-[760px] items-end overflow-hidden text-cream",
        "max-[640px]:block max-[640px]:h-auto max-[640px]:min-h-0",
        // gradients (desktop / phone)
        "before:absolute before:inset-0 before:z-[1] before:content-['']",
        "before:bg-[linear-gradient(90deg,rgba(24,26,18,.78)_0%,rgba(24,26,18,.45)_40%,rgba(24,26,18,0)_70%),linear-gradient(0deg,rgba(24,26,18,.75)_0%,rgba(24,26,18,0)_45%)]",
        "max-[640px]:before:bg-[linear-gradient(0deg,rgba(24,26,18,.85),rgba(24,26,18,.55)_60%,rgba(24,26,18,.45))]",
      ].join(" ")}
    >
      <div className="absolute inset-0 animate-kenburns motion-reduce:animate-none">
        <Image
          src="/images/hero.jpg"
          alt="A family walking along the tree-lined entrance boulevard of Lumbini Vana, Kollur"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[center_40%]"
        />
      </div>

      <p className="absolute right-10 top-[118px] z-[2] rotate-180 text-[11px] tracking-[0.2em] text-cream/75 [writing-mode:vertical-rl] max-[640px]:hidden">
        TG RERA · {site.rera}
      </p>

      <div className="wrap-wide relative z-[2] pb-[150px] max-[640px]:pt-[130px] max-[640px]:pb-10">
        <p className="eyebrow !text-cream/90">Kollur, Hyderabad · Now open for early buyers</p>
        <h1
          id="hero-title"
          className="my-[26px] max-w-[820px] text-[clamp(56px,7.4vw,112px)] leading-[.98] !text-cream max-[640px]:text-[50px]"
        >
          A forest to live in,
          <br />
          <em>quietly</em> grand.
        </h1>
        <p className="max-w-[560px] text-[17px] font-light text-cream/90">
          174 G+2 independent villas across 24 acres of canopy, boulevards and gardens — with a 6,270 sq. m clubhouse at
          the heart of it all.
        </p>

        <div className="mt-9 mb-[30px] flex max-w-[720px] max-[640px]:flex-col">
          <div className="flex-[1.5] bg-cream px-[30px] py-[22px] text-olive">
            <small className="block text-[11px] uppercase tracking-[0.24em] opacity-75">Villas starting at</small>
            <b className="num text-[46px] leading-[1.15] tracking-[0.01em] max-[640px]:text-[38px]">
              ₹6.5 Cr
              <em className="ml-2 text-xs not-italic tracking-[0.2em] opacity-70">ONWARDS</em>
            </b>
          </div>
          <div className="flex flex-1 flex-col justify-center bg-olive px-7 py-[22px]">
            <small className="block text-[11px] uppercase tracking-[0.24em] opacity-75">Limited period</small>
            <p className="mt-1.5 text-[15px] leading-[1.4]">Amenity charges free at launching price</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3.5 max-[640px]:[&>a]:w-full">
          <a href="#enquire" className="btn btn-solid">Enquire now</a>
          <a href="#villas" className="btn btn-ghost">Villa configurations</a>
          <a href="#plans" className="btn btn-ghost">Floor plans</a>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-[2] border-t border-cream/22 bg-[rgba(24,26,18,.25)] backdrop-blur-[6px] max-[640px]:relative">
        <ul className="wrap-wide grid grid-cols-5 max-[1100px]:grid-cols-3 max-[640px]:grid-cols-2">
          {heroStats.map((s, i) => (
            <li
              key={s.label}
              className={[
                "border-l border-cream/18 py-[22px] pl-7 first:border-l-0 first:pl-0",
                i >= 3 ? "max-[1100px]:hidden" : "",
                "max-[640px]:py-4 max-[640px]:pl-[18px] max-[640px]:[&:nth-child(3)]:border-l-0 max-[640px]:[&:nth-child(3)]:pl-0",
              ].join(" ")}
            >
              <b className="num block text-[38px] leading-none max-[640px]:text-[32px]">{s.value}</b>
              <span className="text-[11px] uppercase tracking-[0.22em] opacity-80">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
