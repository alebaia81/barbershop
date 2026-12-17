import { MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function MethodSection() {
  return (
    <section
      id="chi-siamo"
      aria-labelledby="chi-siamo-heading"
      className="py-16 sm:py-24 lg:py-28 border-t border-[#26262C]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Asymmetric Image Column */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-sm border border-[#26262C] bg-[#16161A]">
              <img
                src={siteConfig.media.methodImage}
                alt="Strumenti sartoriali selezionati utilizzati in Rocca Barber Caurs"
                loading="lazy"
                className="w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/5] object-cover"
              />
            </div>
          </div>

          {/* 3 Numbered Pillars Column */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A065] mb-3">
              Chi Siamo
            </p>
            <h2
              id="chi-siamo-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#F4F2ED]"
            >
              Taglio preciso, orari comodi e prezzi onesti.
            </h2>

            <ol className="mt-10 divide-y divide-[#26262C] border-t border-b border-[#26262C]">
              {siteConfig.methodPillars.map((pillar) => (
                <li
                  key={pillar.number}
                  className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                >
                  <span className="sm:col-span-2 font-display text-lg font-semibold text-[#C5A065]">
                    {pillar.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-semibold text-[#F4F2ED]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                      {pillar.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`tel:${siteConfig.phoneDisplay.replace(/\s+/g, '')}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C5A065] text-[#0D0D0F] hover:bg-[#D4B27A] transition-colors rounded-sm"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Chiama Ora
              </a>

              <a
                href={siteConfig.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#16161A] text-[#F4F2ED] border border-[#26262C] hover:border-[#C5A065] hover:text-[#C5A065] transition-colors rounded-sm"
              >
                <MapPin className="w-4 h-4 text-[#C5A065]" aria-hidden="true" />
                Come Arrivare
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
