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
  payoff: 'Barbershop & Grooming · Caorso',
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
      featured: true,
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
      title: "Consulenza d'Immagine",
      description:
        'Ogni appuntamento inizia con uno studio mirato dei lineamenti, della struttura del capello e dello stile personale per progettare un risultato coerente e facile da mantenere.',
    },
    {
      number: '02.',
      title: 'Precisione Sartoriale',
      description:
        'Tecniche di taglio geometriche, forbice su misura e sfumature calibrate al millimetro. Nessuna fretta: ogni servizio rispetta il tempo necessario per un dettaglio impeccabile.',
    },
    {
      number: '03.',
      title: 'Rituali & Prodotti Selezionati',
      description:
        'Panni caldi agli oli essenziali, formulazioni botaniche e strumenti sterilizzati per trasformare il grooming in un momento autentico di cura e decompressione.',
    },
  ],
  lookbook: [
    {
      id: 'look-cut',
      src: asset('images/cut.avif'),
      alt: 'Taglio sartoriale maschile eseguito con precisione in salone',
      caption: 'Taglio Sartoriale & Texture',
      category: 'Capelli',
    },
    {
      id: 'look-beard',
      src: asset('images/beard.avif'),
      alt: 'Rituale barba tradizionale con rifinitura di precisione',
      caption: 'Rituale Barba & Contorni',
      category: 'Barba',
    },
    {
      id: 'look-hero',
      src: asset('images/hero.avif'),
      alt: 'Atmosfera architettonica e minimalista di Rocca Barber Caurs',
      caption: 'Spazio & Atmosfera',
      category: 'Salone',
    },
    {
      id: 'look-tools',
      src: asset('images/tools.avif'),
      alt: 'Strumenti sartoriali da barbiere in acciaio e bronzo',
      caption: 'Strumenti & Dettaglio',
      category: 'Strumenti',
    },
  ],
  reviews: {
    averageRating: '4.9',
    totalCount: 128,
    items: [
      {
        id: 'rev-1',
        author: 'Lorenzo M.',
        service: 'Taglio classico',
        rating: 5,
        text: 'Ambiente curato nei minimi dettagli e puntualità impeccabile. Il taglio tiene benissimo la forma anche dopo settimane: si percepisce subito la precisione.',
        date: '2 settimane fa',
      },
      {
        id: 'rev-2',
        author: 'Matteo R.',
        service: 'Taglio + barba',
        rating: 5,
        text: 'Un vero momento di pausa. Grande attenzione alle proporzioni del viso, mano precisa e comodissimo il fatto che sia aperto tutti i giorni fino alle 21.',
        date: '1 mese fa',
      },
      {
        id: 'rev-3',
        author: 'Federico G.',
        service: 'Solo barba',
        rating: 5,
        text: 'Servizio rapido, pulito e curato. Atmosfera rilassata e prezzi onestissimi: si esce davvero soddisfatti.',
        date: '1 mese fa',
      },
    ],
  },
};
