"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { budgetOptions, unitOptions } from "@/lib/content";
import { Icon } from "@/components/Icon";

type Mode = "enquire" | "brochure" | "price" | "plans" | "visit";

const MODES: Record<Mode, { kicker: string; title: React.ReactNode; button: string; done: string }> = {
  enquire: { kicker: "Enquiry", title: <>Speak to <em>our team.</em></>, button: "Submit enquiry", done: "Our team will be in touch with you shortly." },
  brochure: { kicker: "Brochure", title: <>Download <em>the brochure.</em></>, button: "Send me the brochure", done: "The Lumbini Vana brochure is on its way to you." },
  price: { kicker: "Pricing", title: <>Get <em>the price.</em></>, button: "Get price details", done: "Our team will share the latest pricing with you shortly." },
  plans: { kicker: "Floor plans", title: <>Request <em>detailed plans.</em></>, button: "Send me the plans", done: "Detailed floor plans are on their way to you." },
  visit: { kicker: "Site visit", title: <>Book a <em>site visit.</em></>, button: "Request a visit", done: "Our team will call you to confirm your visit." },
};
const UNIT_INDEX: Record<string, number> = { "267": 0, "350": 1, "450": 2 };

function guessMode(el: HTMLElement): Mode {
  const t = (el.textContent || "").toLowerCase();
  if (/brochure/.test(t)) return "brochure";
  if (/plan/.test(t)) return "plans";
  if (/price/.test(t)) return "price";
  if (/visit/.test(t)) return "visit";
  return "enquire";
}

const field =
  "h-12 w-full rounded-none border border-line bg-cream px-4 font-sans text-[14.5px] font-light text-ink outline-none transition-colors placeholder:text-[#a49c8a] focus:border-olive focus:bg-white [font-feature-settings:'lnum'_1,'tnum'_1]";
const label = "mb-2 block text-[10.5px] uppercase tracking-[0.26em] text-olive";

/**
 * Split-card enquiry popup. Opens from ANY `[data-modal]` element or `<a href="#enquire">`
 * via a capture-phase click listener, so sections only need markup.
 * Static site: submissions are validated client-side; wire the submit to your CRM/form endpoint.
 */
export function EnquiryModal() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("enquire");
  const [sent, setSent] = useState(false);
  const [unit, setUnit] = useState(unitOptions[0]);
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean }>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    lastFocus.current?.focus({ preventScroll: true });
  }, []);

  // Global capture listener
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-modal], a[href="#enquire"]');
      if (!t || t.closest("#enquiry-modal")) return;
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("vana:menu-close"));
      const m = (t.dataset.modal as Mode) || guessMode(t);
      setMode(MODES[m] ? m : "enquire");
      const u = t.dataset.unit;
      if (u && UNIT_INDEX[u] != null) setUnit(unitOptions[UNIT_INDEX[u]]);
      setSent(false);
      setErrors({});
      lastFocus.current = document.activeElement as HTMLElement;
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Scroll lock + focus first field
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const id = window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 350);
    return () => {
      root.style.overflow = prev;
      window.clearTimeout(id);
    };
  }, [open]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = nameRef.current?.value.trim() ?? "";
    const phone = (phoneRef.current?.value ?? "").replace(/\D/g, "");
    const next = { name: !name, phone: phone.length < 10 };
    setErrors(next);
    if (next.name) return nameRef.current?.focus();
    if (next.phone) return phoneRef.current?.focus();
    // TODO: send `new FormData(e.currentTarget)` to your form service / CRM here (static site — no server).
    e.currentTarget.reset();
    setUnit(unitOptions[0]);
    setSent(true);
  };

  const m = MODES[mode];

  return (
    <div
      id="enquiry-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-title"
      aria-hidden={!open}
      inert={!open}
      className={[
        "fixed inset-0 z-[300] grid place-items-center p-6 transition-[opacity,visibility] duration-[450ms] ease-lux",
        "max-[860px]:place-items-end max-[860px]:p-0",
        open ? "visible opacity-100" : "invisible opacity-0",
      ].join(" ")}
    >
      <div className="absolute inset-0 bg-[rgba(18,20,14,.55)] backdrop-blur-[10px]" onClick={close} aria-hidden="true" />

      <div
        className={[
          "relative grid max-h-[calc(100vh-48px)] w-full max-w-[1000px] grid-cols-[1fr_1.05fr] overflow-hidden bg-cream shadow-[0_40px_90px_-30px_rgba(0,0,0,.65)] transition-transform duration-[600ms] ease-lux",
          "max-[860px]:h-full max-[860px]:max-h-screen max-[860px]:grid-cols-1 max-[860px]:content-start max-[860px]:overflow-y-auto",
          open ? "translate-y-0 scale-100" : "translate-y-6 scale-[.98] max-[860px]:translate-y-10 max-[860px]:scale-100",
        ].join(" ")}
      >
        {/* Photo */}
        <div className="relative min-h-[600px] overflow-hidden text-cream max-[860px]:h-[200px] max-[860px]:min-h-[200px]">
          <Image src="/images/b2-villanight.jpg" alt="Lumbini Vana villa at dusk" fill sizes="(max-width:860px) 100vw, 480px" className="object-cover object-[center_40%]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(20,23,15,.85),rgba(20,23,15,.1)_62%)]" />
          <div className="absolute inset-x-9 bottom-[34px] z-[2] max-[860px]:inset-x-6 max-[860px]:bottom-[22px]">
            <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-gold-l before:h-px before:w-9 before:bg-current before:opacity-70">
              Lumbini Vana · Kollur
            </p>
            <p className="mt-3.5 font-serif text-[44px] font-light leading-[1.02] text-cream max-[860px]:text-[30px]">
              A forest to live in, <em>quietly grand.</em>
            </p>
            <div className="mt-[22px] flex gap-[30px] max-[860px]:hidden">
              {[
                ["174", "G+2 villas"],
                ["24", "Acres"],
                ["₹6.5 Cr", "Onwards"],
              ].map(([v, l]) => (
                <div key={l}>
                  <b className="num block text-[32px] leading-none">{v}</b>
                  <span className="text-[10px] uppercase tracking-[0.22em] opacity-80">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form side */}
        <div className="relative overflow-y-auto px-10 pt-9 pb-[30px] max-[860px]:static max-[860px]:overflow-visible max-[860px]:px-6 max-[860px]:pt-7 max-[860px]:pb-[34px]">
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-[22px] top-[22px] z-[5] grid size-[42px] place-items-center rounded-full border border-line bg-cream text-olive transition-colors hover:border-olive hover:bg-olive hover:text-cream max-[860px]:right-4 max-[860px]:top-4 max-[860px]:border-transparent max-[860px]:bg-cream/95"
          >
            <Icon name="X" className="size-[18px]" strokeWidth={1.3} />
          </button>

          {!sent ? (
            <form onSubmit={onSubmit} noValidate autoComplete="on">
              <span className="text-[11px] uppercase tracking-[0.3em] text-gold">{m.kicker}</span>
              <h2 id="enquiry-title" className="mt-2 mb-1.5 pr-[50px] text-[40px] max-[860px]:text-[34px]">
                {m.title}
              </h2>

              <div className="mt-4">
                <label htmlFor="m-name" className={label}>Name</label>
                <input
                  ref={nameRef}
                  id="m-name"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Your full name"
                  aria-invalid={errors.name || undefined}
                  className={`${field} ${errors.name ? "!border-[#b5523b]" : ""}`}
                />
              </div>
              <div className="grid grid-cols-2 gap-3.5 max-[480px]:grid-cols-1 max-[480px]:gap-0">
                <div className="mt-4">
                  <label htmlFor="m-phone" className={label}>Number</label>
                  <input
                    ref={phoneRef}
                    id="m-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    placeholder="+91 00000 00000"
                    aria-invalid={errors.phone || undefined}
                    className={`${field} ${errors.phone ? "!border-[#b5523b]" : ""}`}
                  />
                </div>
                <div className="mt-4">
                  <label htmlFor="m-mail" className={label}>Mail</label>
                  <input id="m-mail" name="email" type="email" autoComplete="email" placeholder="you@example.com" className={field} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3.5 max-[480px]:grid-cols-1 max-[480px]:gap-0">
                <div className="mt-4">
                  <label htmlFor="m-unit" className={label}>Unit type</label>
                  <Select id="m-unit" name="unit" value={unit} onChange={setUnit} options={unitOptions} />
                </div>
                <div className="mt-4">
                  <label htmlFor="m-budget" className={label}>Budget range</label>
                  <Select id="m-budget" name="budget" options={budgetOptions} />
                </div>
              </div>
              <div className="mt-4">
                <label htmlFor="m-msg" className={label}>Message</label>
                <textarea
                  id="m-msg"
                  name="message"
                  rows={3}
                  placeholder="Anything you'd like us to know"
                  className={`${field} h-[76px] resize-y py-[13px]`}
                />
              </div>
              <button
                type="submit"
                className="mt-[22px] flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-olive text-[12.5px] uppercase tracking-[0.24em] text-cream transition-colors hover:bg-forest"
              >
                {m.button}
                <Icon name="ArrowRight" className="size-4" strokeWidth={1.4} />
              </button>
              <p className="mt-3.5 text-[11.5px] font-light leading-normal text-[#8c8572]">
                By submitting, you agree to be contacted by Lumbini Constructions about Lumbini Vana.
              </p>
            </form>
          ) : (
            <div className="flex h-full flex-col items-start justify-center py-5" role="status">
              <span className="grid size-[46px] place-items-center rounded-full bg-sage text-olive">
                <Icon name="Check" className="size-6" strokeWidth={1.6} />
              </span>
              <h2 id="enquiry-title" className="mt-5 text-[40px]">Thank you.</h2>
              <p className="text-[15px] font-light">{m.done}</p>
              <button
                type="button"
                onClick={close}
                className="mt-[22px] flex h-14 w-full max-w-[220px] items-center justify-center rounded-full bg-olive text-[12.5px] uppercase tracking-[0.24em] text-cream hover:bg-forest"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Select({
  id,
  name,
  options,
  value,
  onChange,
}: {
  id: string;
  name: string;
  options: string[];
  value?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        {...(value !== undefined ? { value, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => onChange?.(e.target.value) } : { defaultValue: options[0] })}
        className={`${field} cursor-pointer appearance-none pr-9 text-[13.5px] font-normal`}
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <span aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 size-2 -translate-y-[70%] rotate-45 border-r-[1.4px] border-b-[1.4px] border-olive" />
    </div>
  );
}
