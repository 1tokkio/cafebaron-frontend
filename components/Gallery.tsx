import Image from "next/image";
import { FadeIn } from "./FadeIn";

const images = [
  { src: "/images/gallery-1.webp", alt: "Terraza con vista a la bahía", area: "big" },
  { src: "/images/gallery-2.webp", alt: "Interior con ventanales", area: "small" },
  { src: "/images/gallery-3.webp", alt: "Detalle de café", area: "small" },
  { src: "/images/gallery-4.webp", alt: "Ambiente / mesas", area: "wide" },
] as const;

const areaClass: Record<(typeof images)[number]["area"], string> = {
  big: "min-[860px]:col-start-1 min-[860px]:col-end-2 min-[860px]:row-start-1 min-[860px]:row-end-3",
  small: "",
  wide: "min-[860px]:col-start-2 min-[860px]:col-end-4 min-[860px]:row-start-2 min-[860px]:row-end-3",
};

export function Gallery() {
  return (
    <FadeIn>
      <section id="lugar" className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid grid-cols-1 items-center gap-9 min-[860px]:grid-cols-[0.9fr_1.1fr] min-[860px]:gap-14">
          <div>
            <span className="mb-3 block text-[13px] tracking-[0.18em] text-terracotta uppercase">
              El lugar
            </span>
            <h2 className="mb-4.5 font-serif text-[32px] leading-[1.05] font-medium min-[860px]:text-[44px]">
              Un rooftop con la bahía de frente
            </h2>
            <p className="mb-4 text-base text-ink-soft">
              Ventanales, mucha luz natural y una terraza abierta a la bahía de Valparaíso. Un espacio pensado
              para hacer una pausa larga.
            </p>
            <p className="text-base text-ink-soft">
              Ideal para trabajar tranquilo por la mañana o compartir una tarde de café y helado mirando el mar.
            </p>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-1 [scroll-snap-type:x_mandatory] min-[860px]:grid min-[860px]:h-[520px] min-[860px]:grid-cols-3 min-[860px]:grid-rows-2 min-[860px]:overflow-visible">
            {images.map((img) => (
              <div
                key={img.src}
                className={`relative h-[300px] w-[82%] flex-none [scroll-snap-align:start] overflow-hidden rounded-xl min-[860px]:h-full min-[860px]:w-full ${areaClass[img.area]}`}
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(min-width: 860px) 33vw, 82vw" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
