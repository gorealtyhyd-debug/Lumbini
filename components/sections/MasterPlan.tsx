import { masterStats } from "@/lib/content";
import { MasterPlanStage } from "./MasterPlanStage";
import { MasterPlanLegend } from "./MasterPlanLegend";

export function MasterPlan() {
  return (
    <section id="masterplan" aria-labelledby="masterplan-title" className="bg-forest pt-[100px] pb-[90px] text-cream sm:pt-[120px]">
      <div className="wrap reveal mb-[50px] flex flex-col items-start gap-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <div className="eyebrow eyebrow-light">Master plan</div>
          <h2 id="masterplan-title" className="h2 text-cream">
            Every villa, <em>held by green.</em>
          </h2>
        </div>
        <p className="lead max-w-[440px] text-cream/75">
          Villa clusters along tree-lined streets, with the clubhouse and amenity spine at the heart of 24 acres. Tap a pin to
          explore.
        </p>
      </div>

      <MasterPlanStage />

      <div className="border-y border-gold-l/20 bg-[#1C2016]">
        <dl className="wrap grid grid-cols-3 min-[1101px]:grid-cols-5">
          {masterStats.map((s, i) => (
            <div
              key={s.label}
              className={`flex min-w-0 flex-col py-7 ${i === 0 ? "pl-0" : "border-l border-gold-l/15 pl-4 sm:pl-7"} ${i > 2 ? "max-[1100px]:hidden" : ""}`}
            >
              <dt className="order-2 text-[11px] uppercase tracking-[0.22em] opacity-80">{s.label}</dt>
              <dd className="num order-1 text-[36px] leading-none text-gold-l sm:text-[44px]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <MasterPlanLegend />
    </section>
  );
}
