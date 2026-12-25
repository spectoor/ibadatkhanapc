import { getSunset } from "sunrise-sunset-js";
import { geo } from "@/lib/seo";

/** Heure de Magribh à Plateau Caillou : coucher du soleil arrondi à la dizaine de minutes supérieure. */
export function getMagribhTime(date: Date = new Date()): string {
  const sunset = getSunset(geo.latitude, geo.longitude, date);
  if (!sunset) return '--:--';

  const parts = new Intl.DateTimeFormat('fr-FR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Indian/Reunion',
  }).formatToParts(sunset);
  const value = (type: string) => parseInt(parts.find(p => p.type === type)?.value || '0');

  const total = value('hour') * 60 + Math.ceil(value('minute') / 10) * 10;
  const hours = Math.floor(total / 60) % 24;
  return `${hours.toString().padStart(2, '0')}:${(total % 60).toString().padStart(2, '0')}`;
}
