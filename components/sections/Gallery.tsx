import Image from "next/image";
import { gallery, img } from "@/lib/content";

export function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="py-[90px] sm:py-[130px] sm:pb-[120px]">
      <div className="wrap">
        <div className="reveal text-center">
          <div className="eyebrow eyebrow-center">Gallery</div>
          <h2 id="gallery-title" className="h2 mb-[54px]!">
            A living forest, <em>woven into everyday life.</em>
          </h2>
        </div>
        <div className="reveal columns-2 gap-2.5 sm:columns-3 sm:gap-4 lg:columns-4">
          {gallery.map(([file, caption, h]) => (
            <figure
              key={file}
              className="group relative m-0 mb-2.5 cursor-zoom-in break-inside-avoid overflow-hidden sm:mb-4"
              style={{ height: `clamp(${Math.round(h * 0.62)}px, ${(h / 3.6).toFixed(1)}vw, ${h}px)` }}
              data-lb={img(`${file}.jpg`)}
              data-lb-alt={caption}
            >
              <Image
                src={img(`${file}.jpg`)}
                alt={`${caption} — Lumbini Vana, Kollur`}
                fill
                sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
                className="object-cover transition-transform duration-[1200ms] ease-lux group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(20,20,14,.7),transparent)] px-[18px] pb-3.5 pt-10 text-[11px] uppercase tracking-[.22em] text-cream opacity-0 transition-opacity duration-[400ms] group-hover:opacity-100">
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
