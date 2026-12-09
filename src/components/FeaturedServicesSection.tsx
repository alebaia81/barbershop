import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { ServiceIcon } from './ServiceIcon';

interface FeaturedServicesSectionProps {
  onOpenListino: () => void;
}

export function FeaturedServicesSection({
  onOpenListino,
}: FeaturedServicesSectionProps) {
  const featuredServices = siteConfig.services.filter((s) => s.featured);

  return (
    <section
      id="servizi"
      aria-labelledby="servizi-evidenza-heading"
      className="py-16 sm:py-24 lg:py-28 border-t border-[#26262C]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A065] mb-3">
              Listino Prezzi
            </p>
            <h2
              id="servizi-evidenza-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#F4F2ED]"
            >
              I servizi più richiesti
            </h2>
          </div>

          <a
            href="/listino"
            onClick={(e) => {
              e.preventDefault();
              onOpenListino();
            }}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] bg-[#16161A] text-[#F4F2ED] border border-[#26262C] hover:border-[#C5A065] hover:text-[#C5A065] transition-colors rounded-sm self-start md:self-auto"
          >
            Vedi tutto il Listino
            <ArrowRight className="w-4 h-4 text-[#C5A065]" aria-hidden="true" />
          </a>
        </div>

        {/* Balanced 2x2 Editorial Price Grid */}
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-14 border-t border-[#C5A065]/25">
          {featuredServices.map((service) => (
            <li
              key={service.id}
              className="py-6 border-b border-[#C5A065]/20 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-0">
                <ServiceIcon
                  icon={service.icon}
                  className="w-7 h-7 text-[#C5A065] shrink-0"
                />
                <div className="min-w-0">
                  <span className="block font-display text-base sm:text-lg font-medium text-[#F4F2ED] leading-snug">
                    {service.name}
                  </span>
                  {service.duration && (
                    <span className="mt-0.5 block text-xs text-[#9CA3AF]">
                      {service.duration}
                    </span>
                  )}
                </div>
              </div>

              <span className="font-display text-xl sm:text-2xl font-medium text-[#C5A065] shrink-0 tabular-nums">
                {service.price}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#9CA3AF]">
            Inclusi anche Taglio Bambini, Filo e Shampoo nel listino completo ({siteConfig.services.length} servizi).
          </p>
          <a
            href="/listino"
            onClick={(e) => {
              e.preventDefault();
              onOpenListino();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C5A065] text-[#0D0D0F] hover:bg-[#D4B27A] transition-colors rounded-sm shrink-0"
          >
            Apri il Listino Completo
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
