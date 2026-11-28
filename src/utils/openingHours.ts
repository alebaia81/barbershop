import type { DaySchedule } from '../config/siteConfig';

export interface OpeningStatus {
  isOpen: boolean;
  label: string;
}

function parseMinutes(timeStr: string): number {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
}

/**
 * Computes whether the barbershop is currently open based on local time
 * and the configured weekly schedule.
 */
export function getOpeningStatus(
  schedule: DaySchedule[],
  now: Date = new Date()
): OpeningStatus {
  const dayIndex = now.getDay();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const todaySchedule = schedule.find((d) => d.dayIndex === dayIndex);

  if (todaySchedule && todaySchedule.slots.length > 0) {
    // Check if currently inside an open slot
    for (const slot of todaySchedule.slots) {
      const openMin = parseMinutes(slot.open);
      const closeMin = parseMinutes(slot.close);
      if (currentMinutes >= openMin && currentMinutes < closeMin) {
        return {
          isOpen: true,
          label: `Aperto ora · Chiusura alle ${slot.close}`,
        };
      }
    }

    // Check if there is an upcoming slot later today
    for (const slot of todaySchedule.slots) {
      const openMin = parseMinutes(slot.open);
      if (currentMinutes < openMin) {
        return {
          isOpen: false,
          label: `Chiuso ora · Riapre oggi alle ${slot.open}`,
        };
      }
    }
  }

  // Otherwise find the next open day
  for (let offset = 1; offset <= 7; offset++) {
    const nextDayIndex = (dayIndex + offset) % 7;
    const nextSchedule = schedule.find((d) => d.dayIndex === nextDayIndex);
    if (nextSchedule && nextSchedule.slots.length > 0) {
      const firstOpen = nextSchedule.slots[0].open;
      const dayText = offset === 1 ? 'domani' : nextSchedule.label;
      return {
        isOpen: false,
        label: `Chiuso ora · Riapre ${dayText} alle ${firstOpen}`,
      };
    }
  }

  return {
    isOpen: false,
    label: 'Chiuso ora',
  };
}
