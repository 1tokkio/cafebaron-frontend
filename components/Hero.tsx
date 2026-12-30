import Image from "next/image";
import { OpenStatus } from "./OpenStatus";

export function Hero() {
  return (
    <header id="top" className="relative flex min-h-[80vh] items-end overflow-hidden min-[860px]:min-h-screen">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-nuevo-enhanced.webp"
          alt="Interior de Café Barón, barra de madera y pared de ladrillo blanco"
          fill
          priority
          className="object-cover object-[center_56%]"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(28,25,23,0.66)_0%,rgba(28,25,23,0.38)_54%,rgba(28,25,23,0.12)_100%),linear-gradient(0deg,rgba(28,25,23,0.72)_0%,rgba(28,25,23,0.08)_72%)]" />

      <div className="relative z-20 mx-auto w-full max-w-6xl px-6 pb-24 min-[860px]:pb-32">
        <div className="max-w-[760px]">
          <span className="mb-5 inline-block text-[13px] tracking-[0.2em] text-cream/90 uppercase">
            Cerro Barón · Valparaíso
          </span>
          <h1 className="mb-5 font-serif text-[40px] leading-[1.04] font-medium text-cream min-[860px]:text-[64px]">
            Café de especialidad con la mejor vista de Valparaíso
          </h1>
          <p className="mb-8 max-w-[520px] text-lg text-cream/92">
            Una pausa con luz natural, helado artesanal y la bahía completa frente a la terraza.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a
              href="#carta"
              className="inline-flex items-center rounded-[10px] bg-ink px-7 py-4 text-base font-medium text-cream transition-transform hover:-translate-y-0.5 hover:bg-black"
            >
              Ver la carta
            </a>
            <a
              href="#visitanos"
              className="inline-flex items-center rounded-[10px] border-[1.5px] border-cream/70 px-7 py-4 text-base font-medium text-cream transition-colors hover:border-cream hover:bg-cream/12"
            >
              Cómo llegar
            </a>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-30">
        <OpenStatus />
      </div>
    </header>
  );
}
