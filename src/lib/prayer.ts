import * as adhan from 'adhan';
import { toZonedTime } from 'date-fns-tz';
import { format } from 'date-fns';
import { City, PrayerSettings, PrayerName } from '@/types';

export function getPrayerTimesForDate(
  city: City,
  date: Date,
  settings: Omit<PrayerSettings, 'city'>
): Record<PrayerName, Date> {
  const coordinates = new adhan.Coordinates(city.latitude, city.longitude);
  
  let params: adhan.CalculationParameters;
  switch (settings.calculationMethod) {
    case adhan.CalculationMethod.MuslimWorldLeague:
      params = adhan.CalculationMethod.MuslimWorldLeague();
      break;
    case adhan.CalculationMethod.Egyptian:
      params = adhan.CalculationMethod.Egyptian();
      break;
    case adhan.CalculationMethod.Karachi:
      params = adhan.CalculationMethod.Karachi();
      break;
    case adhan.CalculationMethod.UmmAlQura:
      params = adhan.CalculationMethod.UmmAlQura();
      break;
    case adhan.CalculationMethod.Dubai:
      params = adhan.CalculationMethod.Dubai();
      break;
    case adhan.CalculationMethod.MoonsightingCommittee:
      params = adhan.CalculationMethod.MoonsightingCommittee();
      break;
    case adhan.CalculationMethod.NorthAmerica:
      params = adhan.CalculationMethod.NorthAmerica();
      break;
    case adhan.CalculationMethod.Kuwait:
      params = adhan.CalculationMethod.Kuwait();
      break;
    case adhan.CalculationMethod.Tehran:
      params = adhan.CalculationMethod.Tehran();
      break;
    case adhan.CalculationMethod.Singapore:
      params = adhan.CalculationMethod.Singapore();
      break;
    default:
      params = adhan.CalculationMethod.MuslimWorldLeague();
  }

  params.madhab = settings.asrMethod === 'hanafi' ? adhan.AsrMethod.Hanafi : adhan.AsrMethod.Shafi;

  // Apply adjustments (in minutes)
  params.adjustments = {
    fajr: settings.adjustments.Fajr,
    sunrise: 0,
    dhuhr: settings.adjustments.Dhuhr,
    asr: settings.adjustments.Asr,
    maghrib: settings.adjustments.Maghrib,
    isha: settings.adjustments.Isha,
    midnight: 0,
  };

  const prayerTimes = new adhan.PrayerTimes(coordinates, date, params);

  // Convert times to the city's timezone
  const timezone = city.timezone;
  
  return {
    Fajr: toZonedTime(prayerTimes.fajr, timezone),
    Sunrise: toZonedTime(prayerTimes.sunrise, timezone),
    Dhuhr: toZonedTime(prayerTimes.dhuhr, timezone),
    Asr: toZonedTime(prayerTimes.asr, timezone),
    Maghrib: toZonedTime(prayerTimes.maghrib, timezone),
    Isha: toZonedTime(prayerTimes.isha, timezone),
  };
}

export function getNextPrayer(
  prayerTimes: Record<PrayerName, Date>,
  now: Date
): { name: PrayerName; time: Date } | null {
  const prayers: { name: PrayerName; time: Date }[] = [
    { name: 'Fajr', time: prayerTimes.Fajr },
    { name: 'Dhuhr', time: prayerTimes.Dhuhr },
    { name: 'Asr', time: prayerTimes.Asr },
    { name: 'Maghrib', time: prayerTimes.Maghrib },
    { name: 'Isha', time: prayerTimes.Isha },
  ];

  for (const prayer of prayers) {
    if (prayer.time > now) {
      return prayer;
    }
  }

  return null;
}

export function getTomorrowFajr(
  city: City,
  today: Date,
  settings: Omit<PrayerSettings, 'city'>
): Date {
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  
  const times = getPrayerTimesForDate(city, tomorrow, settings);
  return times.Fajr;
}

export function formatTime(date: Date): string {
  return format(date, 'HH:mm');
}

export function getTimeUntil(target: Date, now: Date): string {
  const diffMs = target.getTime() - now.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 60) {
    return `через ${diffMins} мин`;
  }
  
  const hours = Math.floor(diffMins / 60);
  const mins = diffMins % 60;
  
  if (hours === 1 && mins === 0) {
    return 'через 1 час';
  }
  
  if (hours === 1) {
    return `через 1 ч ${mins} мин`;
  }
  
  return `через ${hours} ч ${mins} мин`;
}

export function todayKeyInTimezone(timezone: string): string {
  const now = new Date();
  const zonedNow = toZonedTime(now, timezone);
  return format(zonedNow, 'yyyy-MM-dd');
}
