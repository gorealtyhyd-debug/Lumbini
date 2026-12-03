"use client";

import { useMemo, useState } from "react";
import { site } from "@/lib/site";

/* ---------- maths ---------- */
const PRICE_MIN = site.priceFrom; // ₹6.5 Cr
const PRICE_MAX = 150_000_000; // ₹15 Cr

const UNITS = [
  { value: "267", label: "267 Sq. Yds · 3,809 SFT" },
  { value: "350", label: "350 Sq. Yds · 4,478 SFT" },
  { value: "450", label: "450 Sq. Yds · 5,916 SFT" },
] as const;

function emiCalc(price: number, dpPct: number, rate: number, years: number) {
  const down = Math.round((price * dpPct) / 100);
  const loan = price - down;
  const r = rate / 12 / 100;
  const n = years * 12;
  const emi = r === 0 ? loan / n : (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const repay = emi * n;
  return { down, loan, emi, interest: repay - loan, repay, cost: repay + down };
}

const cr = (n: number) => (n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : `₹${(n / 1e5).toFixed(2)} L`);
const lakh = (n: number) => `₹${(n / 1e5).toFixed(2)} L`;
const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/* ---------- small pieces ---------- */
function Slider({
  id, label, value, display, min, max, step, onChange,
}: {
  id: string; label: string; value: number; display: string; min: number; max: number; step: number; onChange: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="mt-[22px] first:mt-0">
      <div className="mb-1.5 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[10.5px] uppercase tracking-[0.24em] text-olive">{label}</label>
        <output htmlFor={id} className="num text-xl text-ink">{display}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="vana-range"
        style={{ ["--p" as string]: `${pct}%` }}
        aria-valuetext={display}
      />
    </div>
  );
}

function Dial({ loan, repay, emi, years, rate }: { loan: number; repay: number; emi: number; years: number; rate: number }) {
  const R = 86;
  const C = 2 * Math.PI * R;
  const pf = loan / repay;
  const gap = 6;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[460px]">
      <svg viewBox="0 0 200 200" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="100" cy="100" r={R} fill="none" stroke="#E2D6C2" strokeWidth="10" />
        <circle
          cx="100" cy="100" r={R} fill="none" stroke="#4B4D39" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={`${Math.max(C * pf - gap, 0)} ${C}`}
          className="transition-[stroke-dasharray] duration-500 ease-lux"
        />
        <circle
          cx="100" cy="100" r={R} fill="none" stroke="#D9C39C" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={`${Math.max(C * (1 - pf) - gap, 0)} ${C}`}
          strokeDashoffset={-C * pf}
          className="transition-[stroke-dasharray,stroke-dashoffset] duration-500 ease-lux"
        />
        <circle cx="100" cy="100" r="72" fill="none" stroke="#E2D6C2" strokeWidth=".6" strokeDasharray="1 3" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center" aria-live="polite">
        <small className="text-[10.5px] uppercase tracking-[0.26em] text-gold">Monthly EMI</small>
        <b className="num mt-2.5 mb-1.5 text-[44px] leading-none text-ink sm:text-[56px] lg:text-[64px]">{lakh(emi)}</b>
        <span className="num text-[13px]">
          for {years} years at {rate.toFixed(2)} %
        </span>
        <span className="num mt-1 text-[12px] text-muted">{rupees(emi)} / month</span>
      </div>
    </div>
  );
}

/* ---------- section ---------- */
export function PricingCalculator() {
  const [unit, setUnit] = useState<string>("267");
  const [price, setPrice] = useState<number>(PRICE_MIN);
  const [dp, setDp] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const o = useMemo(() => emiCalc(price, dp, rate, years), [price, dp, rate, years]);
  const onRequest = unit !== "267";

  const selectUnit = (v: string) => {
    setUnit(v);
    if (v === "267") setPrice(PRICE_MIN);
  };

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-sand px-[22px] py-[90px] sm:px-10 lg:px-20 lg:py-[100px]">
      <div className="mx-auto max-w-(--container-site)">
        <div className="reveal text-center">
          <p className="eyebrow eyebrow-center">Pricing &amp; EMI</p>
          <h2 id="pricing-title" className="mt-3.5 text-[42px] sm:text-[52px] lg:text-[58px]">
            One number <em>that matters.</em>
          </h2>
        </div>

        <div className="reveal mt-10 grid items-center gap-10 md:grid-cols-2 lg:grid-cols-[1fr_460px_1fr] lg:gap-14">
          {/* dial — first on phones/tablets */}
          <div className="md:col-span-2 lg:order-2 lg:col-span-1">
            <Dial loan={o.loan} repay={o.repay} emi={o.emi} years={years} rate={rate} />
          </div>

          {/* left controls */}
          <div className="min-w-0 lg:order-1">
            <div>
              <div className="mb-1.5 flex items-baseline justify-between">
                <label htmlFor="calc-unit" className="text-[10.5px] uppercase tracking-[0.24em] text-olive">Villa type</label>
              </div>
              <div className="relative flex h-12 items-center border border-line bg-cream px-4 after:pointer-events-none after:absolute after:right-[18px] after:top-[17px] after:size-[7px] after:rotate-45 after:border-b-[1.4px] after:border-r-[1.4px] after:border-olive">
                <select
                  id="calc-unit"
                  value={unit}
                  onChange={(e) => selectUnit(e.target.value)}
                  className="h-full w-full cursor-pointer appearance-none bg-transparent pr-6 text-sm text-ink outline-none"
                >
                  {UNITS.map((u) => (
                    <option key={u.value} value={u.value}>{u.label}</option>
                  ))}
                </select>
              </div>
              {onRequest && <p className="mt-1.5 text-[11.5px] text-gold">Price on request — set your estimate with the slider.</p>}
            </div>
            <div className="mt-[22px]">
              <Slider id="calc-price" label="Property price" value={price} display={cr(price)} min={PRICE_MIN} max={PRICE_MAX} step={500_000} onChange={setPrice} />
            </div>
            <Slider id="calc-dp" label="Down payment" value={dp} display={`${dp} % · ${cr(o.down)}`} min={10} max={50} step={1} onChange={setDp} />
          </div>

          {/* right controls + summary */}
          <div className="min-w-0 lg:order-3">
            <Slider id="calc-rate" label="Interest rate" value={rate} display={`${rate.toFixed(2)} %`} min={7} max={11} step={0.05} onChange={setRate} />
            <Slider id="calc-yrs" label="Loan tenure" value={years} display={`${years} years`} min={5} max={30} step={1} onChange={setYears} />

            <dl className="mt-[30px] border-t border-line text-sm">
              {[
                { k: "Principal (loan)", v: cr(o.loan), dot: "bg-olive" },
                { k: "Total interest", v: cr(o.interest), dot: "bg-gold-l" },
                { k: "Total loan repayment", v: cr(o.repay) },
                { k: "Total cost incl. down payment", v: cr(o.cost) },
              ].map((row) => (
                <div key={row.k} className="flex items-baseline justify-between gap-4 border-b border-line py-3.5">
                  <dt className="flex items-center">
                    {row.dot && <i className={`mr-2.5 inline-block size-2.5 rounded-full ${row.dot}`} aria-hidden="true" />}
                    {row.k}
                  </dt>
                  <dd className="num text-[22px] text-ink">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="reveal mt-[34px] flex flex-col items-center gap-3.5 text-center">
          <div className="flex flex-wrap justify-center gap-2.5">
            <button type="button" className="btn btn-dark" data-modal="price" data-unit={unit}>Get exact price</button>
            <button type="button" className="btn btn-line" data-modal="enquire" data-unit={unit}>Talk to our team</button>
          </div>
          <p className="max-w-[640px] text-[11.5px] font-light leading-normal text-[#8C8572]">
            Indicative calculation only. Final pricing, charges and loan terms are subject to the developer and your lender.
          </p>
        </div>
      </div>
    </section>
  );
}
