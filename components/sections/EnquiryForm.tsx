"use client";
import { useState, type FormEvent } from "react";
import { unitOptions } from "@/lib/content";
import { Icon } from "@/components/Icon";

const inputCls =
  "peer w-full rounded-none border-0 border-b border-line bg-transparent py-3.5 text-base font-light text-ink outline-none transition-colors placeholder:text-transparent focus:border-olive";
const labelCls =
  "pointer-events-none absolute left-0 top-3.5 text-sm text-olive/65 transition-all duration-300 ease-lux " +
  "peer-focus:-top-2.5 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-[0.2em] peer-focus:text-gold " +
  "peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.2em] peer-[:not(:placeholder-shown)]:text-gold";

/** On-page site-visit form (client-only; no network request — connect to a form service later). */
export function EnquiryForm() {
  const [sent, setSent] = useState(false);
  const [unit, setUnit] = useState("");
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean }>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const phone = String(fd.get("phone") || "").replace(/\D/g, "");
    const next = { name: !name, phone: phone.length < 10 };
    setErrors(next);
    if (next.name || next.phone) return;
    e.currentTarget.reset();
    setUnit("");
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} noValidate autoComplete="on" className="text-left" aria-label="Book a site visit">
      <div className="mt-5 grid gap-x-[26px] gap-y-1 sm:grid-cols-2">
        <div className="relative mt-[26px]">
          <input id="enq-name" name="name" required placeholder=" " autoComplete="name" aria-invalid={errors.name || undefined}
            className={`${inputCls} ${errors.name ? "border-[#B5523B]" : ""}`} />
          <label htmlFor="enq-name" className={labelCls}>Full name</label>
        </div>
        <div className="relative mt-[26px]">
          <input id="enq-phone" name="phone" type="tel" required placeholder=" " autoComplete="tel" inputMode="tel" aria-invalid={errors.phone || undefined}
            className={`${inputCls} num ${errors.phone ? "border-[#B5523B]" : ""}`} />
          <label htmlFor="enq-phone" className={labelCls}>Phone number</label>
        </div>
        <div className="relative mt-[26px]">
          <input id="enq-email" name="email" type="email" placeholder=" " autoComplete="email" className={inputCls} />
          <label htmlFor="enq-email" className={labelCls}>Email address</label>
        </div>
        <div className="relative mt-[26px]">
          <select
            id="enq-size"
            name="unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className={`${inputCls} num cursor-pointer appearance-none pr-6 ${unit ? "" : "text-transparent"}`}
          >
            <option value="" disabled hidden />
            {unitOptions.map((o) => (
              <option key={o} value={o} className="text-ink">{o}</option>
            ))}
          </select>
          <label
            htmlFor="enq-size"
            className={`pointer-events-none absolute left-0 transition-all duration-300 ease-lux ${
              unit ? "-top-2.5 text-[11px] uppercase tracking-[0.2em] text-gold" : "top-3.5 text-sm text-olive/65"
            }`}
          >
            Villa size
          </label>
          <span className="pointer-events-none absolute right-1 top-5 size-2 rotate-45 border-b-[1.4px] border-r-[1.4px] border-olive" aria-hidden="true" />
        </div>
      </div>

      <label className="mt-[22px] flex cursor-pointer items-start gap-2.5 text-[12.5px] font-light">
        <input type="checkbox" required className="mt-[3px] accent-olive" />
        I agree to be contacted by Lumbini Constructions about Lumbini Vana.
      </label>

      <button type="submit" className="btn btn-dark mt-[22px] w-full">
        Book a site visit <Icon name="ArrowRight" className="size-4" strokeWidth={1.4} />
      </button>

      {sent && (
        <p role="status" className="mt-[30px] border border-gold px-[22px] py-[18px] text-[15px] text-olive">
          Thank you — our team will be in touch shortly.
        </p>
      )}
    </form>
  );
}
