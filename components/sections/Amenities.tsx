import Image from "next/image";
import { amenityTiles, img } from "@/lib/content";
import { AmenitiesAllList } from "./AmenitiesAllList";

export function Amenities() {
  return (
    <section id="amenities" aria-labelledby="amenities-title" className="bg-cream py-[90px] sm:py-[130px]">
      <div className="wrap">
        <div className="reveal mb-[50px] flex flex-col items-start gap-6 sm:flex-row sm:justify-between sm:gap-10">
          <div className="min-w-0">
            <div className="eyebrow">Amenities</div>
            <h2 id="amenities-title" className="h2 mb-0!">
              Sixty reasons <em>to stay in.</em>
            </h2>
          </div>
          <p className="max-w-[300px] text-[14.5px] font-light leading-[1.7] sm:mt-14">
            Imagery from the Lumbini Vana brochure — sport, water, wellness, play and quiet gardens across the clubhouse and the
            24-acre landscape.
          </p>
        </div>

        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-[18px] sm:gap-y-[34px] lg:grid-cols-6">
          {amenityTiles.map(([file, label]) => (
            <li key={file} className="group">
              <figure className="relative m-0 aspect-square overflow-hidden border border-line bg-sand">
                <Image
                  src={img(`${file}.jpg`)}
                  alt={`${label} at Lumbini Vana, Kollur`}
                  fill
                  sizes="(min-width:1024px) 16vw, (min-width:640px) 33vw, 50vw"
                  className={`object-cover transition-transform duration-[1200ms] ease-lux group-hover:scale-[1.07] ${
                    file === "b2-club" ? "object-[58%_center]" : ""
                  }`}
                />
              </figure>
              <p className="mt-3.5 text-[11.5px] uppercase tracking-[.22em] text-ink">{label}</p>
            </li>
          ))}
        </ul>

        <AmenitiesAllList />
      </div>
    </section>
  );
}
