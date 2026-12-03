import Image from "next/image";
import { img, overviewFacts } from "@/lib/content";

export function Overview() {
  return (
    <section id="overview" aria-labelledby="overview-title" className="py-[100px] sm:pt-[140px] sm:pb-[120px]">
      <div className="wrap grid items-center gap-[70px] min-[1101px]:grid-cols-[1.05fr_1fr] min-[1101px]:gap-[90px]">
        <div className="reveal relative min-w-0">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src={img("entrance.jpg")}
              alt="Grand entrance of Lumbini Vana, Kollur, with the landscaped arrival plaza"
              fill
              sizes="(max-width: 1100px) 100vw, 600px"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-[60px] right-0 hidden aspect-[4/3] w-[56%] border-[10px] border-cream shadow-[0_30px_60px_-30px_rgba(40,40,20,.45)] sm:block min-[1101px]:-right-[60px]">
            <Image
              src={img("b2-villanight.jpg")}
              alt="G+2 villa at Lumbini Vana lit up at dusk"
              fill
              sizes="340px"
              className="object-cover"
            />
          </div>
          <div className="absolute left-0 top-11 bg-[var(--color-forest)] px-[26px] py-[22px] text-center text-cream sm:-left-7">
            <b className="num block text-[44px] leading-none">1985</b>
            <span className="text-[10px] uppercase tracking-[0.24em]">Since</span>
          </div>
        </div>

        <div className="reveal min-w-0">
          <div className="eyebrow">Overview</div>
          <h2 id="overview-title" className="h2">
            Where the city <em>falls away.</em>
          </h2>
          <p className="lead">
            Vana means forest. Here, it is more than a name — it is a way of living. A long, meandering approach leads into a
            12-metre canopy boulevard, where trees, landscaped spaces and quiet internal streets begin to change the pace of
            everyday life.
          </p>

          <dl className="mt-11 grid grid-cols-2 border-t border-line">
            {overviewFacts.map((f, i) => (
              <div
                key={f.label + i}
                className={`flex min-w-0 flex-col items-start gap-2 border-b border-line py-[26px] sm:flex-row sm:items-baseline sm:gap-3.5 ${
                  i % 2 === 0 ? "border-r pr-5" : "pl-[18px] sm:pl-7"
                }`}
              >
                <dt className="order-2 text-xs uppercase leading-[1.4] tracking-[0.18em]">
                  {f.label}
                  {f.sub && (
                    <>
                      <br />
                      {f.sub}
                    </>
                  )}
                </dt>
                <dd className="num order-1 text-[40px] leading-none text-ink sm:text-[48px]">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-[38px] flex flex-wrap gap-3.5">
            <button type="button" data-modal="visit" className="btn btn-dark h-auto min-h-[54px] whitespace-normal py-3 text-center">
              Book a site visit
            </button>
            <button type="button" data-modal="brochure" className="btn btn-line h-auto min-h-[54px] whitespace-normal py-3 text-center">
              Request brochure
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
