import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export type AppRoute = 'home' | 'listino';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isExternal = siteConfig.bookingMode === 'external';

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
    hash?: string
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route, hash);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#0D0D0F]/80 backdrop-blur-md border-b border-[#26262C]">
      <nav
        className="max-w-6xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between"
        aria-label="Navigazione principale"
      >
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, 'home', 'top')}
          className="inline-flex items-center gap-2.5 sm:gap-3 min-w-0 font-display text-xs sm:text-base font-semibold tracking-[0.14em] sm:tracking-[0.22em] text-[#F4F2ED] uppercase hover:text-[#C5A065] transition-colors"
        >
          <img
            src={siteConfig.media.logo}
            alt=""
            aria-hidden="true"
            className="h-8 sm:h-[38px] w-auto object-contain brightness-0 invert opacity-95 shrink-0"
          />
          <span className="truncate">{siteConfig.brandName}</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            <li>
              <a
                href="/listino"
                onClick={(e) => handleLinkClick(e, 'listino')}
                aria-current={currentRoute === 'listino' ? 'page' : undefined}
                className={`text-sm font-medium transition-colors tracking-wide ${
                  currentRoute === 'listino'
                    ? 'text-[#C5A065]'
                    : 'text-[#9CA3AF] hover:text-[#F4F2ED]'
                }`}
              >
                Listino
              </a>
            </li>
            <li>
              <a
                href="/#chi-siamo"
                onClick={(e) => handleLinkClick(e, 'home', 'chi-siamo')}
                className="text-sm font-medium text-[#9CA3AF] hover:text-[#F4F2ED] transition-colors tracking-wide"
              >
                Chi Siamo
              </a>
            </li>
            <li>
              <a
                href="/#galleria"
                onClick={(e) => handleLinkClick(e, 'home', 'galleria')}
                className="text-sm font-medium text-[#9CA3AF] hover:text-[#F4F2ED] transition-colors tracking-wide"
              >
                Galleria
              </a>
            </li>
            <li>
              <a
                href="/#contatti"
                onClick={(e) => handleLinkClick(e, 'home', 'contatti')}
                className="text-sm font-medium text-[#9CA3AF] hover:text-[#F4F2ED] transition-colors tracking-wide"
              >
                Contatti
              </a>
            </li>
          </ul>

          {isExternal ? (
            <a
              href={siteConfig.externalBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C5A065] text-[#0D0D0F] hover:bg-[#D4B27A] transition-colors rounded-sm"
            >
              Prenota Ora
            </a>
          ) : (
            <a
              href="/#prenota"
              onClick={(e) => handleLinkClick(e, 'home', 'prenota')}
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C5A065] text-[#0D0D0F] hover:bg-[#D4B27A] transition-colors rounded-sm"
            >
              Prenota Ora
            </a>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav"
          aria-label={mobileMenuOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'}
          className="md:hidden inline-flex items-center justify-center p-2 text-[#F4F2ED] hover:text-[#C5A065] transition-colors"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav"
          className="md:hidden bg-[#0D0D0F]/95 backdrop-blur-md border-b border-[#26262C] px-5 py-5"
        >
          <ul className="flex flex-col gap-4">
            <li>
              <a
                href="/listino"
                onClick={(e) => handleLinkClick(e, 'listino')}
                aria-current={currentRoute === 'listino' ? 'page' : undefined}
                className={`block py-1 text-sm font-medium transition-colors ${
                  currentRoute === 'listino'
                    ? 'text-[#C5A065]'
                    : 'text-[#F4F2ED] hover:text-[#C5A065]'
                }`}
              >
                Listino
              </a>
            </li>
            <li>
              <a
                href="/#chi-siamo"
                onClick={(e) => handleLinkClick(e, 'home', 'chi-siamo')}
                className="block py-1 text-sm font-medium text-[#F4F2ED] hover:text-[#C5A065] transition-colors"
              >
                Chi Siamo
              </a>
            </li>
            <li>
              <a
                href="/#galleria"
                onClick={(e) => handleLinkClick(e, 'home', 'galleria')}
                className="block py-1 text-sm font-medium text-[#F4F2ED] hover:text-[#C5A065] transition-colors"
              >
                Galleria
              </a>
            </li>
            <li>
              <a
                href="/#contatti"
                onClick={(e) => handleLinkClick(e, 'home', 'contatti')}
                className="block py-1 text-sm font-medium text-[#F4F2ED] hover:text-[#C5A065] transition-colors"
              >
                Contatti
              </a>
            </li>
          </ul>
          {isExternal ? (
            <a
              href={siteConfig.externalBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-5 w-full inline-flex items-center justify-center px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C5A065] text-[#0D0D0F] hover:bg-[#D4B27A] transition-colors rounded-sm"
            >
              Prenota Ora
            </a>
          ) : (
            <a
              href="/#prenota"
              onClick={(e) => handleLinkClick(e, 'home', 'prenota')}
              className="mt-5 w-full inline-flex items-center justify-center px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C5A065] text-[#0D0D0F] hover:bg-[#D4B27A] transition-colors rounded-sm"
            >
              Prenota Ora
            </a>
          )}
        </div>
      )}
    </header>
  );
}
