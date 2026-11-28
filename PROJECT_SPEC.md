# PROJECT_SPEC.md — Contemporary Grooming & Barbershop Landing Page

## 0. VINCOLI RIGIDI DI ESECUZIONE (LEGGERE PRIMA DI INIZIARE)
- **ZERO INIZIATIVE PERSONALI:** Implementa ESCLUSIVAMENTE le sezioni, i testi, i servizi, i colori e le funzionalità elencate in questo documento.
- **NON aggiungere** sezioni extra (niente recensioni finte, niente team inventato, niente newsletter, niente popup, niente blog, niente carrello e-commerce).
- **NON installare** librerie non richieste (solo `lucide-react` e Tailwind CSS).
- **NON inventare** immagini o URL esterni: usa SOLO i 4 file locali in `/public/images/` (`hero.avif`, `cut.avif`, `beard.avif`, `tools.avif`) e `/public/videos/hero.mp4`.
- Attieniti rigorosamente a quanto scritto. Mantieni il design sobrio, architettonico e minimalista.

## 1. Obiettivo e Posizionamento
Realizzare una landing page professionale ad alto impatto visivo per un salone barber moderno di fascia medio-alta ("Contemporary Grooming").
- **Brand provvisorio:** ATELIER GROOMING (configurabile da un unico file `src/config/siteConfig.ts` per rapido rebranding white-label).
- **Obiettivo:** Demo commerciale ad alto tasso di conversione, 100% statica, zero database, zero costi ricorrenti, deploy istantaneo su Cloudflare Pages.

## 2. Stack Tecnologico
- **Frontend:** React 19 + Vite + TypeScript + Tailwind CSS + Lucide React.
- **Configurazione Centralizzata (`src/config/siteConfig.ts`):**
  - Nome brand, payoff, indirizzo, telefono/WhatsApp, link social, orari di apertura.
  - **Modalità Prenotazione Flessibile:** `bookingMode: 'whatsapp' | 'external'` (default `'whatsapp'`, con campo `externalBookingUrl` già predisposto nel caso il cliente usi già Treatwell/Booksy/Google Calendar).

## 3. Design System ("Architectural Dark Grooming")
- **Palette:**
  - Background primario: `#0D0D0F` (Carbon Black)
  - Background superfici/card: `#16161A` con bordi sottili `#26262C`
  - Testo primario: `#F4F2ED` (Warm Off-White)
  - Testo secondario: `#9CA3AF`
  - Accento primario: `#C5A065` (Brushed Bronze / Oro opaco)
- **Tipografia:** Google Fonts `Space Grotesk` (titoli ad alto contrasto) e `Plus Jakarta Sans` (testi e UI).
- **Asset già presenti in `/public`:**
  - Video Hero: `/videos/hero.mp4` con poster `/images/hero.avif`
  - Immagini: `/images/hero.avif`, `/images/cut.avif`, `/images/beard.avif`, `/images/tools.avif`

## 4. Struttura Sezioni & Funzionalità

1. **Navbar Fissa:**
   - Glassmorphism scuro (`backdrop-blur-md`), logo tipografico `ATELIER GROOMING`, link ancorati (*Servizi*, *Metodo*, *Lookbook*, *Studio*), pulsante CTA *"Prenota Ora"* color bronzo `#C5A065`.
2. **Hero Section Editoriale (100vh):**
   - Video background `<video autoPlay muted loop playsInline poster="/images/hero.avif" src="/videos/hero.mp4">` con overlay scuro sfumato per leggibilità perfetta.
   - Badge live con stato apertura calcolato in base all'orario corrente (es. *"Aperto ora · Chiusura alle 19:30"*).
   - Headline editoriale d'impatto, sottotitolo e doppio pulsante (*Prenota su WhatsApp* + *Esplora Listino*).
3. **Listino Servizi & Rituals (`#servizi`):**
   - Tab di filtro: *Tutti*, *Capelli*, *Barba*, *Rituali Combo*.
   - Listino precompilato in italiano:
     - *Taglio Sartoriale & Styling* (45 min · €28) — Consulenza morfologica, lavaggio rinfrescante, taglio forbice/macchinetta e styling finale.
     - *Skin Fade & Dettaglio* (45 min · €30) — Sfumatura a zero ad alta precisione con rifinitura a rasoio e panno caldo.
     - *Rituale Barba Tradizionale* (30 min · €22) — Modellatura a forbice, doppia applicazione di panno caldo agli oli essenziali, rasatura e balsamo lenitivo.
     - *Regolazione Barba Express* (20 min · €15) — Definizione contorni e uniformazione lunghezze.
     - *Atelier Signature Combo (Taglio + Barba)* (75 min · €45) — L'esperienza completa: taglio sartoriale + rituale barba con panno caldo e trattamento cute.
     - *Trattamento Cute Detox & Massaggio* (25 min · €20) — Peeling purificante, vapore e massaggio rilassante.
   - Ogni card ha il bottone *"Prenota questo servizio"* che pre-seleziona quel servizio e scorre fluido al configuratore WhatsApp.
4. **Metodo & Esperienza (`#metodo`):**
   - Layout asimmetrico con immagine `/images/tools.avif` e 3 pilastri numerati (`01. Consulenza d'Immagine`, `02. Precisione Sartoriale`, `03. Rituali & Prodotti Selezionati`).
5. **Lookbook / Galleria (`#lookbook`):**
   - Griglia fotografica curata con `/images/cut.avif`, `/images/beard.avif`, `/images/hero.avif`, `/images/tools.avif` e modale Lightbox al click.
6. **Configuratore Prenotazione Rapida WhatsApp (`#prenota`):**
   - Form interattivo veloce senza registrazione:
     - Selezione Servizio (dropdown/card selezionabili con prezzo e durata visibili).
     - Preferenza Giorno (*Oggi*, *Domani*, *Questo Sabato*, oppure selettore data semplice).
     - Fascia Oraria preferita (*Mattina 09:00–13:00*, *Primo Pomeriggio 14:30–17:00*, *Tardo Pomeriggio 17:00–19:30*).
     - Nome cliente e note opzionali.
   - **Azione finale:** Genera un messaggio WhatsApp formattato in modo chiaro e apre `https://wa.me/<numero>?text=<messaggio_codificato>` in una nuova scheda, più un pulsante secondario *"Copia messaggio"*.
   - Se `siteConfig.bookingMode === 'external'`, mostra il pulsante diretto verso `siteConfig.externalBookingUrl`.
7. **Footer & Info Studio (`#studio`):**
   - Orari settimanali (Mar–Sab 09:00–13:00 / 14:30–19:30, Dom–Lun Chiuso), indirizzo placeholder, pulsante *"Apri su Google Maps"*, icone Instagram/TikTok, informativa privacy essenziale senza cookie di profilazione (nessun banner invasivo necessario).

## 5. Requisiti Tecnici & Qualità
- Responsive mobile-first con barra CTA fissa in basso su smartphone (*"Prenota su WhatsApp"*).
- Accessibilità WCAG 2.2 AA (contrasti elevati, attributi `aria-label`, navigazione da tastiera).
- Codice TypeScript pulito, nessuna chiamata a backend esterni, build statica verificata con `npm run build`.