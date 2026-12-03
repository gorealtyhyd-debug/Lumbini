import { faqs } from "@/lib/content";
import { Icon } from "@/components/Icon";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-sand py-20 md:py-[130px]">
      <div className="wrap grid gap-10 min-[1101px]:grid-cols-[.8fr_1.2fr] min-[1101px]:gap-20">
        <div className="reveal min-w-0 min-[1101px]:sticky min-[1101px]:top-28 min-[1101px]:self-start">
          <div className="eyebrow">FAQ</div>
          <h2 id="faq-title" className="h2">
            Questions, <em>answered.</em>
          </h2>
          <p className="lead">
            Quick facts about Lumbini Vana — location, prices, villa sizes, the clubhouse and approvals.
          </p>
        </div>

        <div className="reveal min-w-0 border-t border-line">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center gap-5 py-6 text-left [&::-webkit-details-marker]:hidden">
                <h3 className="flex-1 text-[22px] sm:text-[26px]">{f.q}</h3>
                <span className="grid size-[34px] flex-none place-items-center rounded-full border border-line text-olive transition-all duration-400 group-open:border-olive group-open:bg-olive group-open:text-cream">
                  <Icon name="Plus" className="size-3.5 transition-transform duration-400 group-open:rotate-45" strokeWidth={1.4} />
                </span>
              </summary>
              <p className="max-w-[640px] pb-6 pr-0 text-[15.5px] font-light leading-[1.7] text-muted sm:pr-14">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
