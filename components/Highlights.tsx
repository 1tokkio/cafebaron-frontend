import { highlights } from "@/lib/content";
import { CoffeeIcon, IceCreamIcon, ViewIcon } from "./icons";
import { FadeIn } from "./FadeIn";

const iconMap = {
  coffee: CoffeeIcon,
  ice: IceCreamIcon,
  view: ViewIcon,
};

export function Highlights() {
  return (
    <FadeIn>
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 min-[860px]:grid-cols-3">
          {highlights.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.title}
                className="rounded-xl border border-sand bg-cream p-9 px-8 transition-transform hover:-translate-y-1 hover:border-terracotta"
              >
                <Icon className="mb-5.5 text-terracotta" />
                <h3 className="mb-2.5 font-serif text-[23px] font-medium">{item.title}</h3>
                <p className="text-[15px] text-ink-soft">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>
    </FadeIn>
  );
}
