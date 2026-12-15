import { ListChecks, Plus } from 'lucide-react';
import type { Member } from '../types';
import type { Counters } from '../hooks/useTaskManager';
import { UserSelector } from './UserSelector';

interface HeaderProps {
  activeUser: Member;
  isPM: boolean;
  counters: Counters;
  onSelectUser: (id: string) => void;
  onNewTask: () => void;
}

export function Counters({ counters }: { counters: Counters }) {
  const items = [
    { label: 'Pendientes', value: counters.pending, dot: 'bg-pending' },
    { label: 'En progreso', value: counters.inProgress, dot: 'bg-progress' },
    { label: 'Completadas', value: counters.completed, dot: 'bg-done' },
  ];

  return (
    <div className="flex items-center gap-3 text-xs">
      {items.map((item, index) => (
        <span key={item.label} className="flex items-center gap-3">
          {index > 0 && <span className="text-ink-3/60">·</span>}
          <span className="flex items-center gap-1.5 whitespace-nowrap text-ink-2">
            <span className={`h-1.5 w-1.5 rounded-full ${item.dot}`} />
            <span className="font-semibold text-ink">{item.value}</span>
            {item.label}
          </span>
        </span>
      ))}
    </div>
  );
}

export function Header({
  activeUser,
  isPM,
  counters,
  onSelectUser,
  onNewTask,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent shadow-lg shadow-accent/25">
            <ListChecks className="h-4 w-4 text-white" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight">Proyecto Atlas</span>
            <span className="block text-[11px] text-ink-3">Sprint 12 · Gestión de tareas</span>
          </span>
        </div>

        <span className="hidden h-6 w-px bg-line lg:block" />
        <span className="hidden lg:block">
          <Counters counters={counters} />
        </span>

        <div className="ml-auto flex items-center gap-2">
          <UserSelector activeUser={activeUser} isPM={isPM} onSelect={onSelectUser} />
          <button
            type="button"
            onClick={onNewTask}
            className="flex h-9 items-center gap-1.5 rounded-lg bg-accent px-3 text-[13px] font-medium text-white shadow-lg shadow-accent/20 transition hover:bg-accent-2 focus:outline-none focus:ring-2 focus:ring-accent/40"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Nueva Tarea</span>
          </button>
        </div>
      </div>
    </header>
  );
}
