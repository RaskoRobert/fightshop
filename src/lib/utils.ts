import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatEUR(value: number, opts: Intl.NumberFormatOptions = {}) {
  return new Intl.NumberFormat('sk-SK', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    ...opts,
  }).format(value);
}

export function formatNumber(value: number) {
  return new Intl.NumberFormat('sk-SK').format(value);
}

export function formatDate(d: string | Date, opts: Intl.DateTimeFormatOptions = {}) {
  const date = typeof d === 'string' ? new Date(d) : d;
  return new Intl.DateTimeFormat('sk-SK', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    ...opts,
  }).format(date);
}

export function formatDateTime(d: string | Date) {
  return formatDate(d, { hour: '2-digit', minute: '2-digit' });
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
