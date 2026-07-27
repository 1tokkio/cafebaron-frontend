import { site } from "@/lib/content";
import { InstagramIcon } from "./icons";
import { FadeIn } from "./FadeIn";

export function Visit() {
  return (
    <FadeIn>
      <section id="visitanos" className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid grid-cols-1 gap-12 min-[860px]:grid-cols-2">
          <div>
            <span className="mb-3 block text-[13px] tracking-[0.18em] text-terracotta uppercase">
              Visítanos
            </span>
            <h2 className="mb-8 font-serif text-[32px] leading-[1.05] font-medium min-[860px]:text-[44px]">
              Cerro Barón, Valparaíso
            </h2>
            <div className="flex flex-col gap-6.5">
              <div>
                <span className="mb-1.5 block text-xs tracking-[0.14em] text-terracotta uppercase">
                  Dirección
                </span>
                <p className="text-base">{site.address}</p>
              </div>
              <div className="border-t border-sand pt-5.5">
                <span className="mb-1.5 block text-xs tracking-[0.14em] text-terracotta uppercase">
                  Horarios
                </span>
                <p className="text-base">
                  Lun a Vie · 8:30 – 20:00
                  <br />
                  Fin de semana y feriados · 9:30 – 19:00
                </p>
              </div>
              <div className="border-t border-sand pt-5.5">
                <span className="mb-1.5 block text-xs tracking-[0.14em] text-terracotta uppercase">
                  Contacto
                </span>
                <p className="text-base">
                  {site.phone}
                  <br />
                  <a href={site.instagramUrl} target="_blank" rel="noopener">
                    @{site.instagram}
                  </a>
                </p>
              </div>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex w-fit items-center gap-2.5 rounded-[10px] bg-ink px-6 py-3.5 text-[15px] font-medium text-cream transition-transform hover:-translate-y-0.5 hover:bg-black"
              >
                <InstagramIcon className="h-[17px] w-[17px]" />
                Síguenos en Instagram
              </a>
            </div>
          </div>
          <div className="min-h-[420px] overflow-hidden rounded-xl border border-sand">
            <iframe
              title="Mapa Café Barón"
              src={site.mapEmbedUrl}
              className="h-full min-h-[420px] w-full grayscale-[15%]"
              style={{ border: 0 }}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
