import { ExternalLink, Instagram, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contatti"
      aria-labelledby="contatti-heading"
      className="border-t border-[#26262C] bg-[#0D0D0F] pt-16 sm:pt-20 pb-14"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 sm:pb-14 border-b border-[#26262C]">
          {/* Brand & Social */}
          <div className="md:col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={siteConfig.media.logo}
                alt=""
                aria-hidden="true"
                className="h-10 sm:h-[44px] w-auto object-contain brightness-0 invert opacity-95 shrink-0"
              />
              <h2
                id="contatti-heading"
                className="font-display text-base sm:text-lg font-semibold tracking-[0.16em] sm:tracking-[0.22em] text-[#F4F2ED] uppercase"
              >
                {siteConfig.brandName}
              </h2>
            </div>
            <p className="mt-3 text-sm text-[#9CA3AF] leading-relaxed">
              {siteConfig.payoff}
            </p>

            {(siteConfig.social.instagram || siteConfig.social.tiktok) && (
              <div className="mt-6 flex items-center gap-3">
                {siteConfig.social.instagram && (
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-[#16161A] border border-[#26262C] text-[#F4F2ED] hover:border-[#C5A065] hover:text-[#C5A065] transition-colors"
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                {siteConfig.social.tiktok && (
                  <a
                    href={siteConfig.social.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-[#16161A] border border-[#26262C] text-[#F4F2ED] hover:border-[#C5A065] hover:text-[#C5A065] transition-colors"
                  >
                    <TikTokIcon className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Weekly Hours */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A065] mb-4">
              Orari di Apertura
            </h3>
            <dl className="space-y-3 text-sm">
              {siteConfig.hoursSummary.map((row) => (
                <div
                  key={row.days}
                  className="flex flex-col xl:flex-row xl:justify-between gap-1 pb-2.5 border-b border-[#26262C]/70 last:border-b-0"
                >
                  <dt className="font-medium text-[#F4F2ED]">{row.days}</dt>
                  <dd
                    className={
                      row.closed ? 'text-[#9CA3AF]' : 'text-[#F4F2ED]'
                    }
                  >
                    {row.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Location & Maps */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A065] mb-4">
              Dove Siamo
            </h3>
            <address className="not-italic space-y-2.5 text-sm text-[#9CA3AF]">
              <p className="flex items-start gap-2.5 text-[#F4F2ED]">
                <MapPin
                  className="w-4 h-4 text-[#C5A065] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{siteConfig.address.full}</span>
              </p>
            </address>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={`tel:${siteConfig.phoneDisplay.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C5A065] text-[#0D0D0F] hover:bg-[#D4B27A] transition-colors rounded-sm"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                Chiama Ora
              </a>

              <a
                href={siteConfig.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#16161A] text-[#F4F2ED] border border-[#26262C] hover:border-[#C5A065] hover:text-[#C5A065] transition-colors rounded-sm"
              >
                Apri su Google Maps
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Privacy & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <p>
            © {currentYear} {siteConfig.brandName}. Tutti i diritti riservati.
          </p>
          <p className="max-w-xl sm:text-right leading-relaxed">
            Privacy essenziale: questo sito è statico e non utilizza cookie di profilazione, tracker pubblicitari né raccoglie dati personali.
          </p>
        </div>
      </div>
    </footer>
  );
}
