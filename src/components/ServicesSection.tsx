import { siteConfig } from '../config/siteConfig';
import { ServiceIcon } from './ServiceIcon';

export function ServicesSection() {
  return (
    <section
      id="servizi"
      aria-labelledby="servizi-heading"
      className="py-10 sm:py-14 pb-24 sm:pb-28"
    >
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="mb-12 pb-8 border-b border-[#C5A065]/30">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A065] mb-3">
            {siteConfig.brandName}
          </p>
          <h1
            id="servizi-heading"
            className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#F4F2ED]"
          >
            Listino Prezzi
          </h1>
          <p className="mt-3 text-sm text-[#9CA3AF]">
            Tutti i servizi disponibili in salone — {siteConfig.address.full}.
          </p>
        </div>

        {/* Clean Single-Column Menu matching the shop's real price list */}
        <ul className="divide-y divide-[#C5A065]/20 border-b border-[#C5A065]/20">
          {siteConfig.services.map((service) => (
            <li
              key={service.id}
              className="py-5 sm:py-6 flex items-center justify-between gap-4"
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

        <p className="mt-8 text-xs sm:text-sm text-[#9CA3AF]">
          Aperto tutti i giorni <span className="text-[#F4F2ED]">09:00 – 21:00</span> · Orario continuato, non chiudiamo mai.
        </p>
      </div>
    </section>
  );
}
