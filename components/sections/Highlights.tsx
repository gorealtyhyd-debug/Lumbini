import { highlights } from "@/lib/content";
import { Icon } from "@/components/Icon";

export function Highlights() {
  return (
    <section aria-labelledby="highlights-title" className="py-[100px] sm:py-[130px]">
      <div className="wrap">
        <div className="reveal mb-[60px] flex flex-col items-start gap-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <div className="eyebrow">Why Vana</div>
            <h2 id="highlights-title" className="h2">
              Designed around <em>the way you live.</em>
            </h2>
          </div>
          <p className="lead max-w-[440px]">
            Privacy of villa living, the calm of nature and thoughtful design — a community that feels distinctly personal.
          </p>
        </div>

        <ul className="reveal grid border-l border-t border-line sm:grid-cols-2 min-[1101px]:grid-cols-3">
          {highlights.map((h, i) => (
            <li
              key={h.title}
              className="group relative overflow-hidden border-b border-r border-line px-[38px] pb-[46px] pt-11 transition-colors duration-500 ease-lux hover:text-cream"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-y-[101%] bg-olive transition-transform duration-[550ms] ease-lux group-hover:translate-y-0"
              />
              <div className="relative">
                <span className="idx text-xs tracking-[0.24em] text-gold transition-colors group-hover:text-gold-l">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon name={h.icon} className="mb-[22px] mt-7 size-[34px] text-gold" />
                <h3 className="mb-2.5 text-[30px] transition-colors duration-400 group-hover:text-cream">{h.title}</h3>
                <p className="text-[15px] font-light">{h.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
