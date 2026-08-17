import { format, parseISO, isToday } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'EEEE, d MMMM', { locale: undefined });
}

export function formatDateShort(date: string | Date): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'd MMMM');
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 6) return 'Доброй ночи';
  if (hour < 12) return 'Доброе утро';
  if (hour < 18) return 'Добрый день';
  return 'Добрый вечер';
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function isDateToday(dateStr: string): boolean {
  try {
    const date = parseISO(dateStr);
    return isToday(date);
  } catch {
    return false;
  }
}

export function getTodayDateString(timezone?: string): string {
  const now = timezone ? toZonedTime(new Date(), timezone) : new Date();
  return format(now, 'yyyy-MM-dd');
}
