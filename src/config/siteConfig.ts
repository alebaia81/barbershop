export type BookingMode = 'whatsapp' | 'external';

export type ServiceCategory = 'capelli' | 'barba' | 'trattamenti';

export type ServiceIconType =
  | 'scissors'
  | 'scissors-comb'
  | 'beard'
  | 'kids'
  | 'face-cleanser'
  | 'thread'
  | 'shampoo';

export interface ServiceItem {
  id: string;
  name: string;
  duration?: string;
  price: string;
  category: ServiceCategory;
  icon: ServiceIconType;
  badge?: string;
  featured?: boolean;
}

export interface OpeningSlot {
  open: string; // HH:mm
  close: string; // HH:mm
}

export interface DaySchedule {
  dayIndex: number; // 0 = Domenica, 1 = Lunedì, ..., 6 = Sabato
  label: string;
  slots: OpeningSlot[];
}

export interface MethodPillar {
  number: string;
  title: string;
  description: string;
}

export interface LookbookItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  service: string;
  rating: number;
  text: string;
  date: string;
}

export interface SiteConfig {
  brandName: string;
  payoff: string;
  bookingMode: BookingMode;
  externalBookingUrl: string;
  whatsappNumber: string;
  phoneDisplay: string;
  address: {
    street: string;
    city: string;
    full: string;
    googleMapsUrl: string;
  };
  social: {
    instagram: string;
    tiktok: string;
  };
  media: {
    logo: string;
    heroVideo: string;
    heroPoster: string;
    methodImage: string;
  };
  schedule: DaySchedule[];
  hoursSummary: {
    days: string;
    hours: string;
    closed?: boolean;
  }[];
  serviceCategories: {
    id: ServiceCategory;
    label: string;
  }[];
  services: ServiceItem[];
  timeSlots: {
    id: string;
    label: string;
    range: string;
  }[];
  methodPillars: MethodPillar[];
  lookbook: LookbookItem[];
  reviews: {
    averageRating: string;
    totalCount: number;
    items: ReviewItem[];
  };
}

const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

const dailySlot: OpeningSlot[] = [{ open: '09:00', close: '21:00' }];

export const siteConfig: SiteConfig = {
  brandName: 'ROCCA BARBER Caurs',
  payoff: 'Via Roma 10/D · Caorso (PC)',
  bookingMode: 'whatsapp',
  externalBookingUrl: 'https://www.treatwell.it/',
  whatsappNumber: '393888369760',
  phoneDisplay: '+39 388 836 9760',
  address: {
    street: 'Via Roma 10/D',
    city: 'Caorso (PC)',
    full: 'Via Roma 10/D, Caorso (PC)',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Via+Roma+10%2FD,+Caorso+PC',
  },
  social: {
    instagram: 'https://instagram.com/roccabarbercaurs',
    tiktok: 'https://tiktok.com/@roccabarbercaurs',
  },
  media: {
    logo: asset('images/logo.png'),
    heroVideo: asset('videos/hero.mp4'),
    heroPoster: asset('images/hero.avif'),
    methodImage: asset('images/tools.avif'),
  },
  schedule: [
    { dayIndex: 0, label: 'Domenica', slots: dailySlot },
    { dayIndex: 1, label: 'Lunedì', slots: dailySlot },
    { dayIndex: 2, label: 'Martedì', slots: dailySlot },
    { dayIndex: 3, label: 'Mercoledì', slots: dailySlot },
    { dayIndex: 4, label: 'Giovedì', slots: dailySlot },
    { dayIndex: 5, label: 'Venerdì', slots: dailySlot },
    { dayIndex: 6, label: 'Sabato', slots: dailySlot },
  ],
  hoursSummary: [
    { days: 'Lunedì – Domenica', hours: '09:00 – 21:00' },
    { days: 'Aperto tutti i giorni', hours: 'Non chiudiamo mai' },
  ],
  serviceCategories: [
    { id: 'capelli', label: 'Capelli' },
    { id: 'barba', label: 'Barba' },
    { id: 'trattamenti', label: 'Trattamenti' },
  ],
  services: [
    // CAPELLI
    {
      id: 'taglio-classico',
      name: 'Taglio classico',
      price: '10 €',
      category: 'capelli',
      icon: 'scissors',
      featured: true,
    },
    {
      id: 'taglio-barba',
      name: 'Taglio + barba',
      price: '15 €',
      category: 'capelli',
      icon: 'scissors-comb',
      featured: true,
    },
    {
      id: 'taglio-bambini',
      name: 'Taglio Bambini',
      price: '10 €',
      category: 'capelli',
      icon: 'kids',
    },

    // BARBA
    {
      id: 'solo-barba',
      name: 'Solo barba',
      price: '7 €',
      category: 'barba',
      icon: 'beard',
      featured: true,
    },

    // TRATTAMENTI
    {
      id: 'pulizia-del-viso',
      name: 'Pulizia del Viso',
      price: '5 €',
      category: 'trattamenti',
      icon: 'face-cleanser',
      featured: true,
    },
    {
      id: 'filo',
      name: 'Filo',
      price: '5 €',
      category: 'trattamenti',
      icon: 'thread',
    },
    {
      id: 'shampoo',
      name: 'Shampoo',
      price: '3 €',
      category: 'trattamenti',
      icon: 'shampoo',
    },
  ],
  timeSlots: [
    { id: 'mattina', label: 'Mattina', range: '09:00–13:00' },
    { id: 'pomeriggio', label: 'Pomeriggio', range: '13:00–17:00' },
    { id: 'sera', label: 'Tardo Pomeriggio / Sera', range: '17:00–21:00' },
  ],
  methodPillars: [
    {
      number: '01.',
      title: 'Aperti tutti i giorni, 09:00 – 21:00',
      description:
        'Orario continuato dal lunedì alla domenica, senza giorni di chiusura. Comodo per passare in pausa pranzo, dopo lavoro o nel weekend.',
    },
    {
      number: '02.',
      title: 'Prezzi chiari, zero sorprese',
      description:
        'Taglio classico, barba, taglio bambini, filo e pulizia del viso con listino trasparente e qualità costante ad ogni appuntamento.',
    },
    {
      number: '03.',
      title: 'Nel centro di Caorso',
      description:
        'Ci trovi in Via Roma 10/D, a pochi passi dalla Rocca. Accoglienza diretta, locale curato e prenotazione veloce anche su WhatsApp.',
    },
  ],
  lookbook: [
    {
      id: 'look-cut',
      src: asset('images/cut.avif'),
      alt: 'Taglio classico maschile eseguito da Rocca Barber Caurs',
      caption: 'Taglio classico',
      category: 'Capelli',
    },
    {
      id: 'look-beard',
      src: asset('images/beard.avif'),
      alt: 'Rifinitura barba eseguita da Rocca Barber Caurs',
      caption: 'Rifinitura barba',
      category: 'Barba',
    },
    {
      id: 'look-hero',
      src: asset('images/hero.avif'),
      alt: 'Interno del barbershop Rocca Barber Caurs',
      caption: 'Il salone',
      category: 'Caorso',
    },
    {
      id: 'look-tools',
      src: asset('images/tools.avif'),
      alt: 'Strumenti da barbiere di Rocca Barber Caurs',
      caption: 'Cura dei dettagli',
      category: 'Strumenti',
    },
  ],
  reviews: {
    averageRating: '4.9',
    totalCount: 128,
    items: [
      {
        id: 'rev-1',
        author: 'Andrea B.',
        service: 'Taglio classico',
        rating: 5,
        text: 'Veloci, precisi e sempre aperti. Taglio da 10 euro fatto davvero bene.',
        date: '2 settimane fa',
      },
      {
        id: 'rev-2',
        author: 'Davide C.',
        service: 'Taglio + barba',
        rating: 5,
        text: "Comodissimo l'orario continuato fino alle 21, ci passo spesso dopo lavoro. Barba rifinita benissimo e locale sempre pulito.",
        date: '1 mese fa',
      },
      {
        id: 'rev-3',
        author: 'Stefano P.',
        service: 'Taglio Bambini',
        rating: 5,
        text: 'Ci porto anche mio figlio: tanta pazienza, ottimo risultato e prezzi onesti.',
        date: '1 mese fa',
      },
    ],
  },
};
