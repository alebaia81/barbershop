import { Star } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function ReviewsSection() {
  const { averageRating, totalCount, items } = siteConfig.reviews;

  return (
    <section
      id="recensioni"
      aria-labelledby="recensioni-heading"
      className="py-16 sm:py-24 lg:py-28 border-t border-[#26262C]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A065] mb-3">
              Recensioni
            </p>
            <h2
              id="recensioni-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#F4F2ED]"
            >
              La parola ai nostri clienti
            </h2>
          </div>

          {/* Aggregate rating summary */}
          <div className="inline-flex items-center gap-4 px-5 py-3 bg-[#16161A] border border-[#26262C] rounded-sm self-start md:self-auto">
            <span className="font-display text-2xl font-semibold text-[#F4F2ED] tabular-nums">
              {averageRating}
            </span>
            <div>
              <div
                className="flex items-center gap-0.5 text-[#C5A065]"
                aria-label={`Valutazione media ${averageRating} su 5`}
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-3.5 h-3.5 fill-[#C5A065]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-1 text-xs text-[#9CA3AF]">
                Basato su {totalCount} recensioni
              </p>
            </div>
          </div>
        </div>

        {/* Responsive Reviews Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {items.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between p-6 sm:p-7 bg-[#16161A] border border-[#26262C] rounded-sm"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#C5A065]"
                  aria-label={`${review.rating} stelle su 5`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-3.5 h-3.5 fill-[#C5A065]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-5 text-sm leading-relaxed text-[#F4F2ED]/90">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-6 pt-5 border-t border-[#26262C] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-[#F4F2ED]">
                    {review.author}
                  </p>
                  <p className="mt-0.5 text-xs text-[#9CA3AF] truncate">
                    {review.service}
                  </p>
                </div>
                <span className="text-[11px] text-[#9CA3AF] shrink-0">
                  {review.date}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
