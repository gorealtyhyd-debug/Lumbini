import Image from "next/image";
import { EnquiryForm } from "./EnquiryForm";

export function Enquiry() {
  return (
    <section
      id="enquire"
      aria-labelledby="enquire-title"
      className="relative grid min-h-[880px] place-items-center px-6 py-[100px]"
    >
      <Image
        src="/images/b2-entrance.jpg"
        alt="Landscaped arrival boulevard at Lumbini Vana, Kollur"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 z-[1] bg-[rgba(24,26,18,.5)]" aria-hidden="true" />
      <div className="reveal relative z-[2] w-full max-w-[640px] bg-cream px-6 pb-[50px] pt-10 text-center sm:px-[60px] sm:pt-[58px]">
        <div className="eyebrow eyebrow-center">
          Villas from <span className="num">₹6.5 Cr</span>
        </div>
        <h2 id="enquire-title" className="mb-2 mt-4 text-[42px] sm:text-[56px]">
          Come see <em>the forest.</em>
        </h2>
        <p className="text-[15px] font-light">Amenity charges free at launching price. Book a private site visit.</p>
        <EnquiryForm />
      </div>
    </section>
  );
}
