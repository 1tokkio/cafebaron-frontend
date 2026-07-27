import Image from "next/image";
import { site } from "@/lib/content";
import { InstagramIcon } from "./icons";

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-6xl px-6 pt-18 pb-10">
        <div className="grid grid-cols-1 gap-10 border-b border-cream/16 pb-11 sm:grid-cols-2 min-[860px]:grid-cols-3">
          <div>
            <Image src="/images/logo-cream.png" alt="Café Barón" height={40} width={40} className="mb-4.5 h-10 w-auto" />
            <span className="mb-3.5 block font-serif text-xl font-semibold tracking-[0.2em]">CAFÉ BARÓN</span>
            <p className="max-w-[260px] text-sm text-cream/66">
              Cafetería de especialidad y heladería artesanal con vista a la bahía de Valparaíso.
            </p>
          </div>
          <div>
            <span className="mb-3.5 block text-xs tracking-[0.14em] text-terracotta uppercase">Navegación</span>
            <div className="flex flex-col gap-2.5">
              <a href="#carta" className="text-sm text-cream/82">
                Carta
              </a>
              <a href="#lugar" className="text-sm text-cream/82">
                El lugar
              </a>
              <a href="#visitanos" className="text-sm text-cream/82">
                Visítanos
              </a>
            </div>
          </div>
          <div>
            <span className="mb-3.5 block text-xs tracking-[0.14em] text-terracotta uppercase">
              Dónde estamos
            </span>
            <p className="mb-3.5 text-sm text-cream/82">{site.address}</p>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-cream/28 text-cream transition-colors hover:border-terracotta hover:text-terracotta"
            >
              <InstagramIcon className="h-[19px] w-[19px]" />
            </a>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 pt-6">
          <span className="text-[13px] text-cream/50">© 2026 Café Barón · Valparaíso, Chile</span>
          <span className="text-[13px] text-cream/50">Hecho con luz natural y buen café.</span>
        </div>
      </div>
    </footer>
  );
}
