import { ratingSummary, reviews } from "@/lib/content";
import { StarIcon } from "./icons";
import { FadeIn } from "./FadeIn";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} filled={i < count} className={`h-4 w-4 ${i < count ? "text-terracotta" : "text-sand"}`} />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <FadeIn>
      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-10 flex flex-wrap items-center gap-4">
            <span className="font-serif text-5xl font-semibold">{ratingSummary.score}</span>
            <div>
              <Stars count={4} />
              <span className="text-sm text-ink-soft">
                Basado en {ratingSummary.count} opiniones de Google
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 min-[860px]:grid-cols-3">
            {reviews.map((review) => (
              <div key={review.name} className="flex flex-col rounded-xl bg-cream p-7.5 px-7">
                <div className="mb-4">
                  <Stars count={review.stars} />
                </div>
                <p className="mb-5.5 flex-1 text-base leading-[1.55] text-ink">{review.text}</p>
                <span className="font-serif text-base font-medium">{review.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
