"use client";

import { useState } from "react";
import { menu } from "@/lib/menu";
import { site } from "@/lib/content";
import { FadeIn } from "./FadeIn";

export function Menu() {
  const [activeTab, setActiveTab] = useState(0);
  const activeItems = menu[activeTab].items;

  return (
    <FadeIn>
      <section id="carta" className="bg-sand">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="mb-3 block text-[13px] tracking-[0.18em] text-terracotta uppercase">
                La carta
              </span>
              <h2 className="font-serif text-[32px] leading-[1.05] font-medium min-[860px]:text-[44px]">
                Para quedarse horas
              </h2>
            </div>
            <p className="max-w-[340px] text-[15px] text-ink-soft">
              Café filtrado, cocina de todo el día y heladería hecha en casa.
            </p>
          </div>

          <div className="mb-9 flex gap-2.5 overflow-x-auto border-b border-ink/12 pb-1.5 [scrollbar-width:thin]">
            {menu.map((category, i) => (
              <button
                key={category.cat}
                type="button"
                onClick={() => setActiveTab(i)}
                className={`flex-none rounded-[9px] border px-4.5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                  i === activeTab
                    ? "border-transparent bg-ink text-cream"
                    : "border-ink/16 bg-transparent text-ink-soft hover:border-terracotta hover:text-terracotta"
                }`}
              >
                {category.cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 sm:grid-cols-2 min-[860px]:grid-cols-3">
            {activeItems.map((item) => (
              <div key={item.name} className="bg-cream px-6 py-5.5">
                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="font-serif text-lg font-medium">{item.name}</h4>
                  <span className="text-[15px] font-semibold whitespace-nowrap text-terracotta">
                    {item.price}
                  </span>
                </div>
                {item.desc && <p className="mt-1.5 text-[13.5px] text-ink-soft">{item.desc}</p>}
              </div>
            ))}
          </div>

          <div className="mt-9">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2.5 rounded-[10px] bg-ink px-7 py-4 text-[15px] font-medium text-cream transition-transform hover:-translate-y-0.5 hover:bg-black"
            >
              Ver carta completa
            </a>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
