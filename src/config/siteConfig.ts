export type BookingMode = 'whatsapp' | 'external';

export type ServiceCategory = 'capelli' | 'barba' | 'trattamenti';

export interface ServiceItem {
  id: string;
  name: string;
  duration: string;
  price: string;
  category: ServiceCategory;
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

export const siteConfig: SiteConfig = {
  brandName: 'Barber Shop',
  payoff: 'Contemporary Grooming & Barbershop',
  bookingMode: 'whatsapp',
  externalBookingUrl: 'https://www.treatwell.it/',
  whatsappNumber: '393401234567',
  phoneDisplay: '+39 02 8945 1234',
  address: {
    street: 'Via Brera 28',
    city: '20121 Milano (MI)',
    full: 'Via Brera 28, 20121 Milano (MI)',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Via+Brera+28,+20121+Milano+MI',
  },
  social: {
    instagram: 'https://instagram.com/ateliergrooming',
    tiktok: 'https://tiktok.com/@ateliergrooming',
  },
  media: {
    logo: asset('images/logo.png'),
    heroVideo: asset('videos/hero.mp4'),
    heroPoster: asset('images/hero.avif'),
    methodImage: asset('images/tools.avif'),
  },
  schedule: [
    { dayIndex: 0, label: 'Domenica', slots: [] },
    { dayIndex: 1, label: 'Lunedì', slots: [] },
    {
      dayIndex: 2,
      label: 'Martedì',
      slots: [
        { open: '09:00', close: '13:00' },
        { open: '14:30', close: '19:30' },
      ],
    },
    {
      dayIndex: 3,
      label: 'Mercoledì',
      slots: [
        { open: '09:00', close: '13:00' },
        { open: '14:30', close: '19:30' },
      ],
    },
    {
      dayIndex: 4,
      label: 'Giovedì',
      slots: [
        { open: '09:00', close: '13:00' },
        { open: '14:30', close: '19:30' },
      ],
    },
    {
      dayIndex: 5,
      label: 'Venerdì',
      slots: [
        { open: '09:00', close: '13:00' },
        { open: '14:30', close: '19:30' },
      ],
    },
    {
      dayIndex: 6,
      label: 'Sabato',
      slots: [
        { open: '09:00', close: '13:00' },
        { open: '14:30', close: '19:30' },
      ],
    },
  ],
  hoursSummary: [
    { days: 'Mar – Sab', hours: '09:00 – 13:00 / 14:30 – 19:30' },
    { days: 'Dom – Lun', hours: 'Chiuso', closed: true },
  ],
  serviceCategories: [
    { id: 'capelli', label: 'Capelli' },
    { id: 'barba', label: 'Barba' },
    { id: 'trattamenti', label: 'Trattamenti' },
  ],
  services: [
    // CAPELLI
    {
      id: 'taglio-uomo-delux',
      name: 'Taglio uomo Delux',
      duration: '1 h',
      price: '60 €',
      category: 'capelli',
      featured: true,
    },
    {
      id: 'combo-taglio-barba-delux',
      name: 'Combo taglio e barba Delux',
      duration: '1 h 30 min',
      price: '85 €',
      category: 'capelli',
    },
    {
      id: 'taglio-uomo-classico',
      name: 'Taglio uomo classico',
      duration: '30 min',
      price: '33 €',
      category: 'capelli',
      featured: true,
    },
    {
      id: 'taglio-bambino',
      name: 'Taglio bambino 0-12 anni',
      duration: '30 min',
      price: '30 €',
      category: 'capelli',
    },
    {
      id: 'taglio-macchinetta',
      name: 'Taglio a macchinetta misura unica',
      duration: '15 min',
      price: '20 €',
      category: 'capelli',
    },
    {
      id: 'combo-taglio-rasatura-italiana',
      name: "Combo taglio uomo + rasatura barba all'italiana",
      duration: '1 h',
      price: '60 €',
      category: 'capelli',
      featured: true,
    },
    {
      id: 'combo-luxury-vino',
      name: "Combo luxury taglio uomo + rasatura barba all'italiana",
      duration: '1 h',
      price: '75 €',
      category: 'capelli',
      badge: 'con vino',
    },
    {
      id: 'rasatura-testa-lama',
      name: 'Rasatura testa a lama',
      duration: '30 min',
      price: '30 €',
      category: 'capelli',
    },
    {
      id: 'colore-capelli',
      name: 'Colore capelli',
      duration: '30 min',
      price: '30 €',
      category: 'capelli',
    },
    {
      id: 'decolorazione-corti',
      name: 'Decolorazione capelli corti',
      duration: '1 h',
      price: '55 €',
      category: 'capelli',
    },
    {
      id: 'decolorazione-lunghi',
      name: 'Decolorazione capelli lunghi',
      duration: '1 h',
      price: '110 €',
      category: 'capelli',
    },
    {
      id: 'shampoo-piega',
      name: 'Shampoo e piega',
      duration: '15 min',
      price: '15 €',
      category: 'capelli',
    },
    {
      id: 'taglio-uomo-bambino',
      name: 'Taglio uomo + taglio bambino',
      duration: '1 h',
      price: '60 €',
      category: 'capelli',
    },

    // BARBA
    {
      id: 'rasatura-barba-tradizionale',
      name: 'Rasatura barba tradizionale',
      duration: '30 min',
      price: '33 €',
      category: 'barba',
      featured: true,
    },
    {
      id: 'regolazione-barba-espressa',
      name: 'Regolazione barba espressa',
      duration: '15 min',
      price: '25 €',
      category: 'barba',
      featured: true,
    },
    {
      id: 'rifinitura-modellatura-barba',
      name: 'Rifinitura e modellatura barba',
      duration: '30 min',
      price: '33 €',
      category: 'barba',
    },
    {
      id: 'deluxe-trattamento-barba',
      name: 'Deluxe trattamento barba',
      duration: '1 h',
      price: '60 €',
      category: 'barba',
      featured: true,
    },
    {
      id: 'colore-barba',
      name: 'Colore barba',
      duration: '30 min',
      price: '30 €',
      category: 'barba',
    },

    // TRATTAMENTI
    {
      id: 'trattamento-anticaduta',
      name: 'Trattamento anticaduta',
      duration: '30 min',
      price: '20 €',
      category: 'trattamenti',
    },
    {
      id: 'trattamento-gold',
      name: 'Trattamento Gold',
      duration: '1 h 30 min',
      price: '120 €',
      category: 'trattamenti',
      featured: true,
    },
    {
      id: 'scrub-viso',
      name: 'Scrub viso',
      duration: '15 min',
      price: '20 €',
      category: 'trattamenti',
      featured: true,
    },
    {
      id: 'epilazione-viso',
      name: 'Epilazione viso a cera o pinzette',
      duration: '45 min',
      price: '35 €',
      category: 'trattamenti',
    },
    {
      id: 'trattamento-rinforzante',
      name: 'Trattamento rinforzante',
      duration: '30 min',
      price: '35 €',
      category: 'trattamenti',
    },
    {
      id: 'trattamento-scrub-scalpo',
      name: 'Trattamento scrub scalpo',
      duration: '15 min',
      price: '20 €',
      category: 'trattamenti',
    },
    {
      id: 'trattamento-viso',
      name: 'Trattamento viso',
      duration: '30 min',
      price: '30 €',
      category: 'trattamenti',
      featured: true,
    },
  ],
  timeSlots: [
    { id: 'mattina', label: 'Mattina', range: '09:00–13:00' },
    { id: 'primo-pomeriggio', label: 'Primo Pomeriggio', range: '14:30–17:00' },
    { id: 'tardo-pomeriggio', label: 'Tardo Pomeriggio', range: '17:00–19:30' },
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
      alt: 'Atmosfera architettonica e minimalista di Barber Shop',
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
        service: 'Taglio uomo classico',
        rating: 5,
        text: 'Ambiente curato nei minimi dettagli e puntualità impeccabile. Il taglio tiene benissimo la forma anche dopo settimane: si percepisce subito la precisione sartoriale.',
        date: '2 settimane fa',
      },
      {
        id: 'rev-2',
        author: 'Matteo R.',
        service: "Combo taglio uomo + rasatura barba all'italiana",
        rating: 5,
        text: 'Un vero momento di pausa. Doppia applicazione di panno caldo, prodotti eccellenti e attenzione reale alle proporzioni del viso. Il miglior barbershop provato finora.',
        date: '1 mese fa',
      },
      {
        id: 'rev-3',
        author: 'Federico G.',
        service: 'Rasatura barba tradizionale',
        rating: 5,
        text: 'Consulenza iniziale molto chiara e mano estremamente precisa. Atmosfera rilassata, pulita e senza fretta: si esce davvero soddisfatti.',
        date: '1 mese fa',
      },
    ],
  },
};
