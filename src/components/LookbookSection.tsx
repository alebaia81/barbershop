import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function LookbookSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items = siteConfig.lookbook;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      id="galleria"
      aria-labelledby="galleria-heading"
      className="py-16 sm:py-24 lg:py-28 border-t border-[#26262C]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A065] mb-3">
            Galleria
          </p>
          <h2
            id="galleria-heading"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#F4F2ED]"
          >
            Il nostro lavoro
          </h2>
        </div>

        {/* 2-col Mobile / 4-col Desktop Photo Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Apri immagine: ${item.caption}`}
              className="group relative text-left overflow-hidden rounded-sm border border-[#26262C] bg-[#16161A] hover:border-[#C5A065]/60 transition-colors cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F]/85 via-transparent to-transparent opacity-90" />

              <div className="absolute top-3.5 right-3.5 p-2 rounded-sm bg-[#0D0D0F]/70 border border-[#26262C] text-[#F4F2ED] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </div>

              <div className="absolute bottom-0 inset-x-0 p-4">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A065]">
                  {item.category}
                </span>
                <span className="mt-1 block font-display text-sm font-medium text-[#F4F2ED]">
                  {item.caption}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0D0F]/92 backdrop-blur-md p-4 sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#16161A] border border-[#26262C] rounded-sm overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#26262C]">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C5A065]">
                  {activeItem.category}
                </span>
                <p className="font-display text-sm font-medium text-[#F4F2ED]">
                  {activeItem.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Chiudi galleria"
                className="p-2 text-[#9CA3AF] hover:text-[#F4F2ED] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#0D0D0F] flex items-center justify-center">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[75vh] w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + items.length) % items.length
                  )
                }
                aria-label="Immagine precedente"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-sm bg-[#0D0D0F]/80 border border-[#26262C] text-[#F4F2ED] hover:border-[#C5A065] hover:text-[#C5A065] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % items.length)
                }
                aria-label="Immagine successiva"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-sm bg-[#0D0D0F]/80 border border-[#26262C] text-[#F4F2ED] hover:border-[#C5A065] hover:text-[#C5A065] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
