import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { getOpeningStatus, type OpeningStatus } from '../utils/openingHours';

interface HeroSectionProps {
  onOpenListino: () => void;
}

export function HeroSection({ onOpenListino }: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoVisible, setVideoVisible] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [status, setStatus] = useState<OpeningStatus>(() =>
    getOpeningStatus(siteConfig.schedule)
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStatus(getOpeningStatus(siteConfig.schedule));
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || autoplayBlocked) return;

    video.defaultMuted = true;
    video.muted = true;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setVideoVisible(true);
        })
        .catch(() => {
          // iOS Low Power Mode or strict autoplay policy blocks playback:
          // unmount <video> completely so WebKit never shows a centered Play icon.
          setAutoplayBlocked(true);
        });
    }
  }, [autoplayBlocked]);

  return (
    <section
      id="top"
      aria-label="Presentazione"
      className="relative min-h-[100svh] flex items-end md:items-center pt-24 pb-12 md:py-28 overflow-hidden"
    >
      {/* Static Hero Image Fallback (rendered only when autoplay is blocked, e.g. iOS Low Power Mode, avoiding any mismatched image flash before the video starts) */}
      {autoplayBlocked && (
        <img
          src={siteConfig.media.heroPoster}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
        />
      )}

      {/* Background Video (unmounted if autoplay is blocked so iOS never renders a Play button) */}
      {!autoplayBlocked && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onPlaying={() => setVideoVisible(true)}
          src={siteConfig.media.heroVideo}
          aria-hidden="true"
          className={`hero-bg-video pointer-events-none absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
            videoVisible ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Dark editorial gradient overlay (lighter & bottom-focused on mobile so the shop video shines) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0D0D0F]/20 via-transparent via-45% to-[#0D0D0F]/95 md:from-[#0D0D0F]/45 md:via-[#0D0D0F]/15 md:to-[#0D0D0F]/95"
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#0D0D0F]/65 via-[#0D0D0F]/25 to-transparent"
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8">
        <div className="max-w-2xl">
          {/* Live Opening Status Badge */}
          <div
            role="status"
            aria-live="polite"
            className="inline-flex items-center gap-2 px-3 py-1.5 mb-3 md:mb-7 rounded-sm bg-[#16161A]/80 backdrop-blur-sm border border-[#26262C]"
          >
            <span
              aria-hidden="true"
              className={`w-2 h-2 rounded-full ${
                status.isOpen ? 'bg-emerald-400' : 'bg-[#C5A065]'
              }`}
            />
            <span className="text-xs font-medium tracking-wide text-[#F4F2ED]">
              {status.label}
            </span>
          </div>

          {/* Eyebrow (desktop only to keep mobile Hero clean and open) */}
          <p className="hidden md:block text-xs font-semibold uppercase tracking-[0.24em] text-[#C5A065] mb-4">
            {siteConfig.payoff}
          </p>

          {/* Editorial Headline */}
          <h1 className="font-display text-[1.75rem] sm:text-5xl lg:text-[4rem] font-semibold leading-[1.1] md:leading-[1.08] tracking-[-0.02em] text-[#F4F2ED]">
            Il tuo barbiere a Caorso, aperto tutti i giorni.
          </h1>

          {/* Subtitle (desktop only so the background video stays clearly visible on mobile) */}
          <p className="hidden md:block mt-6 text-base sm:text-lg leading-relaxed text-[#F4F2ED]/80 max-w-xl">
            Taglio classico, barba, taglio bambini, pulizia del viso e filo. Orario continuato dalle 09:00 alle 21:00, dal lunedì alla domenica, senza appuntamento.
          </p>

          {/* CTA */}
          <div className="mt-5 md:mt-9 grid grid-cols-2 gap-2.5 md:flex md:flex-wrap md:items-center md:gap-3">
            <a
              href="/listino"
              onClick={(e) => {
                e.preventDefault();
                onOpenListino();
              }}
              className="inline-flex items-center justify-center gap-1.5 md:gap-2 px-3 py-3.5 md:px-7 md:py-4 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] md:tracking-[0.14em] whitespace-nowrap bg-[#C5A065] text-[#0D0D0F] hover:bg-[#D4B27A] transition-colors rounded-sm"
            >
              Vedi il Listino
              <ArrowDownRight className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={`tel:${siteConfig.phoneDisplay.replace(/\s+/g, '')}`}
              className="inline-flex items-center justify-center gap-1.5 md:gap-2 px-3 py-3.5 md:px-6 md:py-4 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] md:tracking-[0.14em] whitespace-nowrap bg-[#16161A]/80 backdrop-blur-sm text-[#F4F2ED] border border-[#26262C] hover:border-[#C5A065]/60 hover:text-[#C5A065] transition-colors rounded-sm"
            >
              <Phone className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#C5A065] shrink-0" aria-hidden="true" />
              Chiama Ora
            </a>

            <a
              href={siteConfig.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center gap-2 px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] bg-[#16161A]/75 backdrop-blur-sm text-[#F4F2ED] border border-[#26262C] hover:border-[#C5A065]/60 hover:text-[#C5A065] transition-colors rounded-sm"
            >
              <MapPin className="w-4 h-4 text-[#C5A065]" aria-hidden="true" />
              Come Arrivare
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
