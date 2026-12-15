import { Inbox, Plus, SearchX } from 'lucide-react';

interface EmptyStateProps {
  hasAnyTask: boolean;
  filtersActive: boolean;
  isPM: boolean;
  onResetFilters: () => void;
  onNewTask: () => void;
}

export function EmptyState({
  hasAnyTask,
  filtersActive,
  isPM,
  onResetFilters,
  onNewTask,
}: EmptyStateProps) {
  const filtered = hasAnyTask && filtersActive;

  const title = filtered
    ? 'Sin resultados'
    : isPM
      ? 'El proyecto aún no tiene tareas'
      : 'No tienes tareas asignadas';

  const message = filtered
    ? 'No encontramos tareas que coincidan con la búsqueda o los filtros aplicados.'
    : isPM
      ? 'Crea la primera tarea del sprint y asígnala a cualquier integrante del equipo.'
      : 'Cuando el PM te asigne tareas, aparecerán aquí. También puedes crear tareas propias.';

  const Icon = filtered ? SearchX : Inbox;

  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-surface">
        <Icon className="h-5 w-5 text-ink-3" />
      </span>
      <h3 className="text-sm font-semibold text-ink">{title}</h3>
      <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-ink-3">{message}</p>
      {filtered ? (
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink-2 transition hover:border-line-strong hover:text-ink"
        >
          Limpiar filtros
        </button>
      ) : (
        <button
          type="button"
          onClick={onNewTask}
          className="mt-5 flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-medium text-white transition hover:bg-accent-2"
        >
          <Plus className="h-3.5 w-3.5" />
          Nueva tarea
        </button>
      )}
    </div>
  );
}
