import { siteConfig, type ServiceCategory } from '../config/siteConfig';
import { ServiceIcon } from './ServiceIcon';

export function ServicesSection() {
  const getByCategory = (category: ServiceCategory) =>
    siteConfig.services.filter((service) => service.category === category);

  return (
    <section
      id="servizi"
      aria-labelledby="servizi-heading"
      className="py-10 sm:py-14 pb-24 sm:pb-28"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A065] mb-3">
            Listino Completo
          </p>
          <h1
            id="servizi-heading"
            className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#F4F2ED]"
          >
            Servizi &amp; Trattamenti
          </h1>
        </div>

        {/* 3-Column Editorial Menu */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-12 gap-y-16 items-start">
          {siteConfig.serviceCategories.map((category) => {
            const items = getByCategory(category.id);
            return (
              <div key={category.id}>
                <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[#F4F2ED] pb-4 border-b border-[#C5A065]/30">
                  {category.label}
                </h2>

                <ul className="divide-y divide-[#C5A065]/15">
                  {items.map((service) => (
                    <li
                      key={service.id}
                      className="py-5 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <ServiceIcon icon={service.icon} />
                        <div className="min-w-0">
                          <span className="block text-sm sm:text-[15px] font-medium text-[#F4F2ED] leading-snug">
                            {service.name}
                          </span>

                          {service.badge && (
                            <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#9CA3AF]">
                              <span
                                aria-hidden="true"
                                className="w-1.5 h-1.5 rounded-full bg-rose-500/90"
                              />
                              {service.badge}
                            </span>
                          )}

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
      </div>
    </section>
  );
}
