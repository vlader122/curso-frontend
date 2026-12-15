import { X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { defaultDueDate } from '../lib/format';
import { PRIORITY_META, PRIORITY_ORDER, STATUS_META, STATUS_ORDER } from '../lib/taskMeta';
import type { Member, Priority, Status, Task, TaskDraft } from '../types';
import { Avatar } from './Avatar';
import { Select } from './Select';

interface TaskDrawerProps {
  open: boolean;
  task: Task | null;
  activeUser: Member;
  members: Member[];
  isPM: boolean;
  onClose: () => void;
  onSave: (draft: TaskDraft) => void;
  onDelete: (id: string) => void;
}

function createDraft(activeUser: Member): TaskDraft {
  return {
    title: '',
    description: '',
    status: 'pending',
    priority: 'medium',
    assigneeId: activeUser.id,
    dueDate: defaultDueDate(),
  };
}

function Field({
  label,
  hint,
  as = 'label',
  children,
}: {
  label: string;
  hint?: string;
  as?: 'label' | 'div';
  children: ReactNode;
}) {
  const Tag = as;
  return (
    <Tag className="block">
      <span className="mb-1.5 block text-[11px] font-medium uppercase tracking-wide text-ink-3">
        {label}
      </span>
      {children}
      {hint && <span className="mt-1.5 block text-[11px] text-ink-3">{hint}</span>}
    </Tag>
  );
}

const inputClass =
  'w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-3 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25';

export function TaskDrawer({
  open,
  task,
  activeUser,
  members,
  isPM,
  onClose,
  onSave,
  onDelete,
}: TaskDrawerProps) {
  const [form, setForm] = useState<TaskDraft>(() => createDraft(activeUser));
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!open) return;
    setConfirmDelete(false);
    setForm(
      task
        ? {
            title: task.title,
            description: task.description,
            status: task.status,
            priority: task.priority,
            assigneeId: task.assigneeId,
            dueDate: task.dueDate,
          }
        : createDraft(activeUser),
    );
  }, [open, task, activeUser]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const canDelete = task !== null;
  const titleValid = form.title.trim().length > 0;

  const patch = (partial: Partial<TaskDraft>) => setForm((prev) => ({ ...prev, ...partial }));

  const submit = () => {
    if (!titleValid) return;
    onSave({ ...form, title: form.title.trim() });
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/55 animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={task ? 'Editar tarea' : 'Nueva tarea'}
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[440px] flex-col border-l border-line bg-surface shadow-2xl shadow-black/60 animate-slide-in"
      >
        <header className="flex items-start justify-between border-b border-line px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-ink">
              {task ? 'Editar tarea' : 'Nueva tarea'}
            </h2>
            <p className="mt-0.5 text-[11px] text-ink-3">
              {task
                ? `${task.id} · creada el ${new Date(task.createdAt).toLocaleDateString('es-ES', {
                    day: 'numeric',
                    month: 'long',
                  })}`
                : isPM
                  ? 'Completa los datos y asígnala a un integrante'
                  : 'Se creará asignada a ti'}
            </p>
          </div>
          <button
            type="button"
            aria-label="Cerrar panel"
            onClick={onClose}
            className="rounded-md p-1.5 text-ink-3 transition hover:bg-surface-3 hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          <Field label="Título">
            <input
              autoFocus={!task}
              value={form.title}
              onChange={(event) => patch({ title: event.target.value })}
              placeholder="Ej.: Integrar API de pagos con Stripe"
              className={inputClass}
            />
          </Field>

          <Field label="Descripción">
            <textarea
              rows={5}
              value={form.description}
              onChange={(event) => patch({ description: event.target.value })}
              placeholder="Añade contexto, enlaces o criterios de aceptación…"
              className={`${inputClass} resize-none leading-relaxed`}
            />
          </Field>

          <Field label="Estado" as="div">
            <div className="grid grid-cols-3 gap-1 rounded-lg border border-line bg-canvas p-1">
              {STATUS_ORDER.map((status) => {
                const isActive = form.status === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => patch({ status: status as Status })}
                    className={`flex items-center justify-center gap-1.5 rounded-md px-1 py-1.5 text-[11px] font-medium transition ${
                      isActive ? 'bg-surface-3 text-ink' : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${STATUS_META[status].dot}`}
                    />
                    {STATUS_META[status].label}
                  </button>
                );
              })}
            </div>
          </Field>

          <Field label="Prioridad" as="div">
            <div className="grid grid-cols-3 gap-1 rounded-lg border border-line bg-canvas p-1">
              {PRIORITY_ORDER.map((priority) => {
                const isActive = form.priority === priority;
                return (
                  <button
                    key={priority}
                    type="button"
                    onClick={() => patch({ priority: priority as Priority })}
                    className={`flex items-center justify-center gap-1.5 rounded-md px-1 py-1.5 text-[11px] font-medium transition ${
                      isActive
                        ? `bg-surface-3 ${PRIORITY_META[priority].text}`
                        : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${PRIORITY_META[priority].dot}`}
                    />
                    {PRIORITY_META[priority].label}
                  </button>
                );
              })}
            </div>
          </Field>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="Fecha límite">
              <input
                type="date"
                value={form.dueDate}
                onChange={(event) => patch({ dueDate: event.target.value })}
                className={inputClass}
              />
            </Field>

            {isPM ? (
              <Field label="Responsable">
                <Select
                  ariaLabel="Responsable de la tarea"
                  value={form.assigneeId}
                  onChange={(value) => patch({ assigneeId: value })}
                  className="[&>select]:h-[38px]"
                  options={members.map((member) => ({
                    value: member.id,
                    label: `${member.name} · ${member.role}`,
                  }))}
                />
              </Field>
            ) : (
              <Field label="Responsable" as="div">
                <div className="flex h-[38px] items-center gap-2 rounded-lg border border-line bg-canvas px-3">
                  <Avatar member={activeUser} size={20} />
                  <span className="truncate text-[13px] text-ink-2">
                    {activeUser.name} (tú)
                  </span>
                </div>
              </Field>
            )}
          </div>

          {!isPM && (
            <p className="rounded-lg border border-line bg-canvas px-3 py-2.5 text-[11px] leading-relaxed text-ink-3">
              Vista de miembro: las tareas que crees se asignan automáticamente a ti y solo verás
              tus propias tareas.
            </p>
          )}
        </div>

        <footer className="flex items-center gap-2 border-t border-line px-5 py-4">
          {canDelete && (
            <button
              type="button"
              onClick={() => {
                if (confirmDelete && task) {
                  onDelete(task.id);
                } else {
                  setConfirmDelete(true);
                }
              }}
              onBlur={() => setConfirmDelete(false)}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                confirmDelete
                  ? 'bg-high/15 text-high hover:bg-high/25'
                  : 'text-ink-3 hover:bg-surface-3 hover:text-ink'
              }`}
            >
              {confirmDelete ? 'Confirmar eliminación' : 'Eliminar'}
            </button>
          )}
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink-2 transition hover:border-line-strong hover:text-ink"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={submit}
              disabled={!titleValid}
              className="rounded-lg bg-accent px-3.5 py-2 text-xs font-medium text-white shadow-lg shadow-accent/20 transition hover:bg-accent-2 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {task ? 'Guardar cambios' : 'Crear tarea'}
            </button>
          </div>
        </footer>
      </aside>
    </>
  );
}
