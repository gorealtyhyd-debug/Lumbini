import { Icon } from "@/components/Icon";

/** Floating enquiry button — the href is intercepted by EnquiryModal to open the popup. */
export function FloatingButton() {
  return (
    <a
      href="#enquire"
      aria-label="Enquire about Lumbini Vana"
      className="fixed right-[26px] bottom-[26px] z-40 grid size-[58px] place-items-center rounded-full bg-olive text-cream shadow-[0_14px_30px_-10px_rgba(0,0,0,.45)] transition-colors hover:bg-forest"
    >
      <Icon name="MessageCircle" className="size-6" strokeWidth={1.4} />
    </a>
  );
}
