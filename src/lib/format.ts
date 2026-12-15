import type { Status } from '../types';

const DAY_MS = 24 * 60 * 60 * 1000;

export function parseDate(date: string): Date {
  return new Date(`${date}T00:00:00`);
}

export function formatDue(date: string): string {
  return parseDate(date).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
}

function startOfToday(): Date {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

export function isOverdue(date: string, status: Status): boolean {
  if (status === 'completed') return false;
  return parseDate(date).getTime() < startOfToday().getTime();
}

export function isDueSoon(date: string, status: Status): boolean {
  if (status === 'completed') return false;
  const diff = parseDate(date).getTime() - startOfToday().getTime();
  return diff >= 0 && diff <= 2 * DAY_MS;
}

export function defaultDueDate(): string {
  return new Date(Date.now() + 3 * DAY_MS).toISOString().slice(0, 10);
}
