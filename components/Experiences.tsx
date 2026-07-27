import Image from "next/image";
import { experiences } from "@/lib/content";
import { ArrowRightIcon } from "./icons";
import { FadeIn } from "./FadeIn";

export function Experiences() {
  return (
    <FadeIn>
      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-9">
            <span className="mb-3 block text-[13px] tracking-[0.18em] text-terracotta uppercase">
              Experiencias
            </span>
            <h2 className="font-serif text-[32px] leading-[1.05] font-medium min-[860px]:text-[44px]">
              Distintas formas de venir
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 min-[860px]:grid-cols-3">
            {experiences.map((exp) => (
              <div
                key={exp.title}
                className="flex flex-col overflow-hidden rounded-xl bg-cream transition-transform hover:-translate-y-1"
              >
                <div className="relative h-[200px]">
                  <Image src={exp.image} alt={exp.title} fill className="object-cover" sizes="(min-width: 860px) 33vw, 100vw" />
                </div>
                <div className="flex flex-1 flex-col p-6.5 pt-6.5 pb-7.5">
                  <h3 className="mb-2 font-serif text-[21px] font-medium">{exp.title}</h3>
                  <p className="mb-5 flex-1 text-[15px] text-ink-soft">{exp.text}</p>
                  <a href="#visitanos" className="inline-flex items-center gap-1.5 text-sm font-medium text-teal">
                    {exp.cta}
                    <ArrowRightIcon />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
