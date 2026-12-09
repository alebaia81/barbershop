import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface MobileStickyCtaProps {
  onGoToBooking: () => void;
}

export function MobileStickyCta({ onGoToBooking }: MobileStickyCtaProps) {
  const isExternal = siteConfig.bookingMode === 'external';

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] bg-[#0D0D0F]/92 backdrop-blur-md border-t border-[#26262C]">
      {isExternal ? (
        <a
          href={siteConfig.externalBookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C5A065] text-[#0D0D0F] hover:bg-[#D4B27A] transition-colors rounded-sm"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          Prenota Online
        </a>
      ) : (
        <a
          href="/#prenota"
          onClick={(e) => {
            e.preventDefault();
            onGoToBooking();
          }}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C5A065] text-[#0D0D0F] hover:bg-[#D4B27A] transition-colors rounded-sm"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          Prenota su WhatsApp
        </a>
      )}
    </div>
  );
}
