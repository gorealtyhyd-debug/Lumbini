import Image from "next/image";
import { img } from "@/lib/content";

const since = [
  { value: "40", label: "Years of legacy" },
  { value: "20+", label: "Years of villas" },
  { value: "400+", label: "Villas delivered" },
];

export function Philosophy() {
  return (
    <section aria-labelledby="philosophy-title" className="overflow-hidden bg-sand py-[100px] sm:py-[130px]">
      <div className="wrap grid items-center gap-[70px] min-[1101px]:grid-cols-[1fr_1.25fr]">
        <div className="reveal min-w-0">
          <div className="eyebrow">The art of building villas</div>
          <h2 id="philosophy-title" className="h2">
            Built over decades. <em>Refined</em> across 400+ villas.
          </h2>
          <p className="lead">
            Since 1985, Lumbini has brought together the craft of thoughtful design, the precision of execution and a deep
            understanding of how families live. Vana is the latest expression of that experience.
          </p>
          <blockquote className="mt-[30px] border-l border-gold pl-[26px] font-serif text-[30px] font-light italic leading-[1.3] text-ink">
            “A place to find your own space. Your own light. Your own rhythm.”
          </blockquote>
          <div className="mt-10 flex flex-wrap gap-x-[30px] gap-y-[22px] sm:gap-10">
            {since.map((s) => (
              <div key={s.label}>
                <b className="num block text-[52px] leading-none text-[var(--color-forest)]">{s.value}</b>
                <span className="text-[11px] uppercase tracking-[0.2em]">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal min-w-0">
          <Image
            src={img("leaf.png")}
            alt="Leaf-shaped collage of life at Lumbini Vana — villas, pool, play area and a family on the lawn"
            width={1800}
            height={1012}
            sizes="(max-width: 1100px) 100vw, 700px"
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
