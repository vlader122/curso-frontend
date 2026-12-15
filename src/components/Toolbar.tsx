import { LayoutGrid, List, Search, X } from 'lucide-react';
import { TEAM } from '../data/mockData';
import { PRIORITY_META, PRIORITY_ORDER, STATUS_META, STATUS_ORDER } from '../lib/taskMeta';
import type { Filters, PriorityFilter, StatusFilter, ViewMode } from '../types';
import type { Counters } from '../hooks/useTaskManager';
import { Select } from './Select';
import { Counters as CountersView } from './Header';

interface ToolbarProps {
  filters: Filters;
  onPatch: (patch: Partial<Filters>) => void;
  view: ViewMode;
  onView: (view: ViewMode) => void;
  isPM: boolean;
  resultCount: number;
  scopedCount: number;
  counters: Counters;
}

export function Toolbar({
  filters,
  onPatch,
  view,
  onView,
  isPM,
  resultCount,
  scopedCount,
  counters,
}: ToolbarProps) {
  const statusOptions: { value: StatusFilter; label: string }[] = [
    { value: 'all', label: 'Todas' },
    ...STATUS_ORDER.map((status) => ({ value: status, label: STATUS_META[status].label })),
  ];

  const priorityOptions: { value: PriorityFilter; label: string }[] = [
    { value: 'all', label: 'Todas' },
    ...PRIORITY_ORDER.map((priority) => ({ value: priority, label: PRIORITY_META[priority].label })),
  ];

  return (
    <div className="border-b border-line bg-canvas">
      <div className="mx-auto max-w-[1440px] px-4 py-3 sm:px-6">
        <div className="mb-2.5 flex items-center justify-between gap-3 lg:hidden">
          <CountersView counters={counters} />
          <span className="shrink-0 text-[11px] text-ink-3">
            {resultCount} de {scopedCount}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-3" />
            <input
              type="search"
              value={filters.search}
              onChange={(event) => onPatch({ search: event.target.value })}
              placeholder="Buscar por título o descripción…"
              aria-label="Buscar tareas"
              className="h-8 w-full rounded-lg border border-line bg-surface pl-8 pr-8 text-[13px] text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 [&::-webkit-search-cancel-button]:hidden"
            />
            {filters.search && (
              <button
                type="button"
                aria-label="Limpiar búsqueda"
                onClick={() => onPatch({ search: '' })}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-ink-3 transition hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-0.5 rounded-lg border border-line bg-surface p-0.5">
            {statusOptions.map((option) => {
              const isActive = filters.status === option.value;
              const dot =
                option.value === 'all' ? null : STATUS_META[option.value].dot;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onPatch({ status: option.value })}
                  className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                    isActive ? 'bg-surface-3 text-ink' : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {dot && <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />}
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-0.5 rounded-lg border border-line bg-surface p-0.5">
            {priorityOptions.map((option) => {
              const isActive = filters.priority === option.value;
              const dot =
                option.value === 'all' ? null : PRIORITY_META[option.value].dot;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onPatch({ priority: option.value })}
                  className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition ${
                    isActive ? 'bg-surface-3 text-ink' : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {dot && <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />}
                  {option.label}
                </button>
              );
            })}
          </div>

          {isPM && (
            <Select
              ariaLabel="Filtrar por integrante"
              className="w-[168px]"
              value={filters.memberId}
              onChange={(value) => onPatch({ memberId: value })}
              options={[
                { value: 'all', label: 'Todos los integrantes' },
                ...TEAM.map((member) => ({ value: member.id, label: member.name })),
              ]}
            />
          )}

          <Select
            ariaLabel="Ordenar tareas"
            className="w-[150px]"
            value={filters.sort}
            onChange={(value) => onPatch({ sort: value as Filters['sort'] })}
            options={[
              { value: 'priority', label: 'Prioridad' },
              { value: 'dueDate', label: 'Vencimiento' },
            ]}
          />

          <div className="ml-auto flex items-center gap-2">
            <span className="hidden text-[11px] text-ink-3 md:inline">
              {resultCount} {resultCount === 1 ? 'resultado' : 'resultados'}
            </span>
            <div className="flex rounded-lg border border-line bg-surface p-0.5">
              <button
                type="button"
                title="Vista lista"
                aria-label="Vista lista"
                aria-pressed={view === 'list'}
                onClick={() => onView('list')}
                className={`rounded-md p-1.5 transition ${
                  view === 'list'
                    ? 'bg-surface-3 text-ink'
                    : 'text-ink-3 hover:text-ink-2'
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                title="Vista tablero"
                aria-label="Vista tablero"
                aria-pressed={view === 'board'}
                onClick={() => onView('board')}
                className={`rounded-md p-1.5 transition ${
                  view === 'board'
                    ? 'bg-surface-3 text-ink'
                    : 'text-ink-3 hover:text-ink-2'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
