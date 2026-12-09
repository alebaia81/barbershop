import { useMemo, useState } from 'react';
import { Calendar, Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

type DayOption = 'Oggi' | 'Domani' | 'Questo Sabato' | 'Data specifica';

const dayOptions: DayOption[] = [
  'Oggi',
  'Domani',
  'Questo Sabato',
  'Data specifica',
];

function formatItalianDate(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-');
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

interface BookingSectionProps {
  selectedServiceId: string;
  onChangeService: (serviceId: string) => void;
}

export function BookingSection({
  selectedServiceId,
  onChangeService,
}: BookingSectionProps) {
  const [dayOption, setDayOption] = useState<DayOption>('Oggi');
  const [customDate, setCustomDate] = useState<string>('');
  const [timeSlotId, setTimeSlotId] = useState<string>(siteConfig.timeSlots[0].id);
  const [customerName, setCustomerName] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const selectedService = useMemo(
    () =>
      siteConfig.services.find((s) => s.id === selectedServiceId) ??
      siteConfig.services[0],
    [selectedServiceId]
  );

  const selectedTimeSlot = useMemo(
    () =>
      siteConfig.timeSlots.find((slot) => slot.id === timeSlotId) ??
      siteConfig.timeSlots[0],
    [timeSlotId]
  );

  const resolvedDay =
    dayOption === 'Data specifica' && customDate
      ? formatItalianDate(customDate)
      : dayOption === 'Data specifica'
        ? 'Da concordare'
        : dayOption;

  const formattedMessage = useMemo(() => {
    const serviceDetail = selectedService.duration
      ? `${selectedService.duration} · ${selectedService.price}`
      : selectedService.price;

    const lines = [
      `Ciao ${siteConfig.brandName}, vorrei prenotare un appuntamento:`,
      `• Servizio: ${selectedService.name} (${serviceDetail})`,
      `• Giorno preferito: ${resolvedDay}`,
      `• Fascia oraria: ${selectedTimeSlot.label} (${selectedTimeSlot.range})`,
    ];

    if (customerName.trim()) {
      lines.push(`• Nome: ${customerName.trim()}`);
    }

    if (notes.trim()) {
      lines.push(`• Note: ${notes.trim()}`);
    }

    lines.push('Grazie!');
    return lines.join('\n');
  }, [selectedService, resolvedDay, selectedTimeSlot, customerName, notes]);

  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    formattedMessage
  )}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = formattedMessage;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <section
      id="prenota"
      aria-labelledby="prenota-heading"
      className="py-24 sm:py-28 border-t border-[#26262C]"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C5A065] mb-3">
            Prenotazione Rapida
          </p>
          <h2
            id="prenota-heading"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#F4F2ED]"
          >
            {siteConfig.bookingMode === 'external'
              ? 'Prenota il tuo appuntamento'
              : 'Configura la tua richiesta su WhatsApp'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#9CA3AF]">
            {siteConfig.bookingMode === 'external'
              ? 'Accedi al calendario online per scegliere servizio, giorno e orario in tempo reale.'
              : 'Nessuna registrazione richiesta. Seleziona servizio, giorno e fascia oraria per inviare subito la richiesta.'}
          </p>
        </div>

        {siteConfig.bookingMode === 'external' ? (
          <div className="p-8 sm:p-10 bg-[#16161A] border border-[#26262C] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#F4F2ED]">
                Prenotazione Online Diretta
              </h3>
              <p className="mt-2 text-sm text-[#9CA3AF]">
                Seleziona il trattamento desiderato e conferma immediatamente sul nostro portale di prenotazione.
              </p>
            </div>
            <a
              href={siteConfig.externalBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C5A065] text-[#0D0D0F] hover:bg-[#D4B27A] transition-colors rounded-sm shrink-0"
            >
              Prenota Online
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Form */}
            <div className="lg:col-span-7 space-y-8 p-6 sm:p-8 bg-[#16161A] border border-[#26262C] rounded-sm">
              {/* 1. Service Selection */}
              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A065] mb-3"
                >
                  1. Seleziona Servizio
                </label>
                <select
                  id="booking-service"
                  value={selectedService.id}
                  onChange={(e) => onChangeService(e.target.value)}
                  className="w-full px-4 py-3.5 text-sm bg-[#0D0D0F] border border-[#26262C] focus:border-[#C5A065] rounded-sm text-[#F4F2ED] cursor-pointer"
                >
                  {siteConfig.serviceCategories.map((category) => (
                    <optgroup key={category.id} label={category.label}>
                      {siteConfig.services
                        .filter((s) => s.category === category.id)
                        .map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.name} —{' '}
                            {service.duration
                              ? `${service.duration} · ${service.price}`
                              : service.price}
                          </option>
                        ))}
                    </optgroup>
                  ))}
                </select>
                <p className="mt-2 text-xs text-[#9CA3AF]">
                  Selezionato:{' '}
                  <span className="text-[#F4F2ED] font-medium">
                    {selectedService.name}
                  </span>
                  {selectedService.duration ? ` · ${selectedService.duration}` : ''}{' '}
                  ·{' '}
                  <span className="text-[#C5A065] font-semibold">
                    {selectedService.price}
                  </span>
                </p>
              </div>

              {/* 2. Day Preference */}
              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A065] mb-3.5">
                  2. Preferenza Giorno
                </legend>
                <div className="flex flex-wrap gap-2.5">
                  {dayOptions.map((option) => {
                    const isSelected = dayOption === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setDayOption(option)}
                        aria-pressed={isSelected}
                        className={`px-4 py-2.5 text-xs font-semibold tracking-wide rounded-sm border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#C5A065] text-[#0D0D0F] border-[#C5A065]'
                            : 'bg-[#0D0D0F]/60 text-[#9CA3AF] border-[#26262C] hover:text-[#F4F2ED] hover:border-[#C5A065]/40'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                {dayOption === 'Data specifica' && (
                  <div className="mt-3.5 max-w-xs">
                    <label
                      htmlFor="booking-custom-date"
                      className="sr-only"
                    >
                      Scegli una data specifica
                    </label>
                    <div className="relative">
                      <Calendar
                        className="w-4 h-4 text-[#C5A065] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="booking-custom-date"
                        type="date"
                        min={todayIso}
                        value={customDate}
                        onChange={(e) => setCustomDate(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#0D0D0F] border border-[#26262C] focus:border-[#C5A065] rounded-sm text-[#F4F2ED]"
                      />
                    </div>
                  </div>
                )}
              </fieldset>

              {/* 3. Time Slot */}
              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A065] mb-3.5">
                  3. Fascia Oraria Preferita
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {siteConfig.timeSlots.map((slot) => {
                    const isSelected = slot.id === selectedTimeSlot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setTimeSlotId(slot.id)}
                        aria-pressed={isSelected}
                        className={`p-3.5 text-left rounded-sm border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#0D0D0F] border-[#C5A065]'
                            : 'bg-[#0D0D0F]/50 border-[#26262C] hover:border-[#C5A065]/40'
                        }`}
                      >
                        <span className="block text-xs font-semibold text-[#F4F2ED]">
                          {slot.label}
                        </span>
                        <span className="mt-1 block text-xs text-[#9CA3AF]">
                          {slot.range}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* 4. Name & Notes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A065] mb-2"
                  >
                    Il tuo nome
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Es. Marco Rossi"
                    autoComplete="name"
                    className="w-full px-4 py-3 text-sm bg-[#0D0D0F] border border-[#26262C] focus:border-[#C5A065] rounded-sm text-[#F4F2ED] placeholder:text-[#9CA3AF]/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A065] mb-2"
                  >
                    Note opzionali
                  </label>
                  <input
                    id="booking-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Es. Preferenza orario o dettagli"
                    className="w-full px-4 py-3 text-sm bg-[#0D0D0F] border border-[#26262C] focus:border-[#C5A065] rounded-sm text-[#F4F2ED] placeholder:text-[#9CA3AF]/60"
                  />
                </div>
              </div>
            </div>

            {/* Summary & WhatsApp Action Panel */}
            <aside className="lg:col-span-5 p-6 sm:p-8 bg-[#16161A] border border-[#26262C] rounded-sm lg:sticky lg:top-24">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A065]">
                Riepilogo Messaggio
              </p>

              <pre className="mt-4 p-4 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-sans bg-[#0D0D0F] border border-[#26262C] rounded-sm text-[#F4F2ED]">
                {formattedMessage}
              </pre>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] bg-[#C5A065] text-[#0D0D0F] hover:bg-[#D4B27A] transition-colors rounded-sm"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Invia richiesta su WhatsApp
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] bg-[#0D0D0F] text-[#F4F2ED] border border-[#26262C] hover:border-[#C5A065]/60 hover:text-[#C5A065] transition-colors rounded-sm cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#C5A065]" aria-hidden="true" />
                      Messaggio copiato
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      Copia messaggio
                    </>
                  )}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? 'Messaggio copiato negli appunti' : ''}
                </span>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
