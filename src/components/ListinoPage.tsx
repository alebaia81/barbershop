import { ArrowLeft } from 'lucide-react';
import { ServicesSection } from './ServicesSection';

interface ListinoPageProps {
  onBackHome: () => void;
}

export function ListinoPage({ onBackHome }: ListinoPageProps) {
  return (
    <div className="pt-28">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onBackHome();
          }}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#9CA3AF] hover:text-[#C5A065] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Torna alla Home
        </a>
      </div>

      <ServicesSection />
    </div>
  );
}
