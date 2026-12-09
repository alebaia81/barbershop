import { ArrowRight } from 'lucide-react';
import { siteConfig, type ServiceCategory } from '../config/siteConfig';
import { ServiceIcon } from './ServiceIcon';

interface FeaturedServicesSectionProps {
  onOpenListino: () => void;
}

export function FeaturedServicesSection({
  onOpenListino,
}: FeaturedServicesSectionProps) {
  const getFeaturedByCategory = (category: ServiceCategory) =>
    siteConfig.services.filter((s) => s.category === category && s.featured);

  return (
    <section
      id="servizi"
      aria-labelledby="servizi-evidenza-heading"
      className="py-24 sm:py-28 border-t border-[#26262C]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A065] mb-3">
              Listino in Evidenza
            </p>
            <h2
              id="servizi-evidenza-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#F4F2ED]"
            >
              I trattamenti più richiesti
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
            Esplora il Listino Completo
            <ArrowRight className="w-4 h-4 text-[#C5A065]" aria-hidden="true" />
          </a>
        </div>

        {/* 3-Column Editorial Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-12 gap-y-12 items-start">
          {siteConfig.serviceCategories.map((category) => {
            const items = getFeaturedByCategory(category.id);
            return (
              <div key={category.id}>
                <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#F4F2ED] pb-3.5 border-b border-[#C5A065]/30">
                  {category.label}
                </h3>

                <ul className="divide-y divide-[#C5A065]/15">
                  {items.map((service) => (
                    <li
                      key={service.id}
                      className="py-4 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <ServiceIcon icon={service.icon} />
                        <div className="min-w-0">
                          <span className="block text-sm sm:text-[15px] font-medium text-[#F4F2ED] leading-snug">
                            {service.name}
                          </span>
                          {service.duration && (
                            <span className="mt-1 block text-xs text-[#9CA3AF]">
                              {service.duration}
                            </span>
                          )}
                        </div>
                      </div>

                      <span className="font-display text-lg sm:text-xl font-medium text-[#C5A065] shrink-0 tabular-nums">
                        {service.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 pt-8 border-t border-[#26262C] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#9CA3AF]">
            Scopri tutti i {siteConfig.services.length} servizi tra tagli, rasature, combo e trattamenti dedicati.
          </p>
          <a
            href="/listino"
            onClick={(e) => {
              e.preventDefault();
              onOpenListino();
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C5A065] hover:text-[#D4B27A] transition-colors"
          >
            Vai alla pagina Listino
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
