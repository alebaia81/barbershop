import { useCallback, useEffect, useState } from 'react';
import { siteConfig } from './config/siteConfig';
import { Navbar, type AppRoute } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ReviewsSection } from './components/ReviewsSection';
import { FeaturedServicesSection } from './components/FeaturedServicesSection';
import { ListinoPage } from './components/ListinoPage';
import { MethodSection } from './components/MethodSection';
import { LookbookSection } from './components/LookbookSection';
import { BookingSection } from './components/BookingSection';
import { FooterSection } from './components/FooterSection';
import { MobileStickyCta } from './components/MobileStickyCta';

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '');

function getRouteFromLocation(): AppRoute {
  const pathname = window.location.pathname.replace(/\/+$/, '');
  const relativePath =
    BASE_PATH && pathname.startsWith(BASE_PATH)
      ? pathname.slice(BASE_PATH.length)
      : pathname;
  return relativePath === '/listino' ? 'listino' : 'home';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => getRouteFromLocation());
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    siteConfig.services[0].id
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!pendingScrollId) return;
    const target = document.getElementById(pendingScrollId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setPendingScrollId(null);
    }
  }, [route, pendingScrollId]);

  const navigate = useCallback((nextRoute: AppRoute, hash?: string) => {
    const targetPath =
      nextRoute === 'listino' ? `${BASE_PATH}/listino` : `${BASE_PATH}/`;
    const targetUrl =
      nextRoute === 'home' && hash && hash !== 'top'
        ? `${BASE_PATH}/#${hash}`
        : targetPath;

    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }

    setRoute(nextRoute);

    if (nextRoute === 'listino' || !hash || hash === 'top') {
      setPendingScrollId(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setPendingScrollId(hash);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-[#F4F2ED]">
      <Navbar currentRoute={route} onNavigate={navigate} />
      <main>
        {route === 'listino' ? (
          <ListinoPage onBackHome={() => navigate('home', 'top')} />
        ) : (
          <>
            <HeroSection onOpenListino={() => navigate('listino')} />
            <ReviewsSection />
            <FeaturedServicesSection
              onOpenListino={() => navigate('listino')}
            />
            <MethodSection />
            <LookbookSection />
            <BookingSection
              selectedServiceId={selectedServiceId}
              onChangeService={setSelectedServiceId}
            />
          </>
        )}
      </main>
      <FooterSection />
      <MobileStickyCta onGoToBooking={() => navigate('home', 'prenota')} />
    </div>
  );
}

export default App;
