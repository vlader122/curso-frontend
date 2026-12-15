import type { Priority, Status } from '../types';

export const STATUS_META: Record<
  Status,
  { label: string; short: string; dot: string; text: string; badge: string }
> = {
  pending: {
    label: 'Pendiente',
    short: 'Pendiente',
    dot: 'bg-pending',
    text: 'text-pending',
    badge: 'border-pending/30 bg-pending/10 text-pending',
  },
  in_progress: {
    label: 'En progreso',
    short: 'En progreso',
    dot: 'bg-progress',
    text: 'text-progress',
    badge: 'border-progress/30 bg-progress/10 text-progress',
  },
  completed: {
    label: 'Completada',
    short: 'Completada',
    dot: 'bg-done',
    text: 'text-done',
    badge: 'border-done/30 bg-done/10 text-done',
  },
};

export const PRIORITY_META: Record<
  Priority,
  { label: string; dot: string; text: string; badge: string }
> = {
  high: {
    label: 'Alta',
    dot: 'bg-high',
    text: 'text-high',
    badge: 'border-high/30 bg-high/10 text-high',
  },
  medium: {
    label: 'Media',
    dot: 'bg-medium',
    text: 'text-medium',
    badge: 'border-medium/30 bg-medium/10 text-medium',
  },
  low: {
    label: 'Baja',
    dot: 'bg-low',
    text: 'text-ink-2',
    badge: 'border-line-strong bg-surface-3 text-ink-2',
  },
};

export const STATUS_ORDER: Status[] = ['pending', 'in_progress', 'completed'];
export const PRIORITY_ORDER: Priority[] = ['high', 'medium', 'low'];
