import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { TEAM } from '../data/mockData';
import { formatDue, isDueSoon, isOverdue } from '../lib/format';
import { STATUS_META, STATUS_ORDER } from '../lib/taskMeta';
import type { Priority, Status, Task } from '../types';
import { Avatar } from './Avatar';
import { PriorityControl } from './PriorityControl';

interface TaskBoardProps {
  tasks: Task[];
  isPM: boolean;
  onOpen: (task: Task) => void;
  onStatus: (id: string, status: Status) => void;
  onPriority: (id: string, priority: Priority) => void;
}

export function TaskBoard({ tasks, isPM, onOpen, onStatus, onPriority }: TaskBoardProps) {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overColumn, setOverColumn] = useState<Status | null>(null);

  const handleDrop = (status: Status) => {
    if (draggingId) onStatus(draggingId, status);
    setDraggingId(null);
    setOverColumn(null);
  };

  return (
    <div className="grid gap-3 md:grid-cols-3">
      {STATUS_ORDER.map((status) => {
        const items = tasks.filter((task) => task.status === status);
        const meta = STATUS_META[status];
        const isOver = overColumn === status;

        return (
          <section
            key={status}
            onDragOver={(event) => {
              event.preventDefault();
              event.dataTransfer.dropEffect = 'move';
              if (overColumn !== status) setOverColumn(status);
            }}
            onDragLeave={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                setOverColumn((prev) => (prev === status ? null : prev));
              }
            }}
            onDrop={(event) => {
              event.preventDefault();
              handleDrop(status);
            }}
            className={`flex min-h-[340px] flex-col rounded-xl border bg-surface/40 transition-colors ${
              isOver ? 'border-accent bg-accent/[0.07]' : 'border-line'
            }`}
          >
            <header className="flex items-center gap-2 border-b border-line px-3.5 py-3">
              <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
              <h2 className="text-[13px] font-semibold text-ink">{meta.label}</h2>
              <span className="rounded-full bg-surface-3 px-1.5 py-0.5 text-[11px] font-medium text-ink-2">
                {items.length}
              </span>
            </header>

            <div className="flex flex-1 flex-col gap-2.5 p-2.5">
              {items.length === 0 ? (
                <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-line px-4 py-8 text-center text-xs text-ink-3">
                  {draggingId ? 'Suelta aquí la tarea' : 'Sin tareas en esta columna'}
                </div>
              ) : (
                items.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    isPM={isPM}
                    dragging={draggingId === task.id}
                    onOpen={onOpen}
                    onPriority={onPriority}
                    onStatus={onStatus}
                    onDragStart={() => setDraggingId(task.id)}
                    onDragEnd={() => {
                      setDraggingId(null);
                      setOverColumn(null);
                    }}
                  />
                ))
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}

interface TaskCardProps {
  task: Task;
  isPM: boolean;
  dragging: boolean;
  onOpen: (task: Task) => void;
  onPriority: (id: string, priority: Priority) => void;
  onStatus: (id: string, status: Status) => void;
  onDragStart: () => void;
  onDragEnd: () => void;
}

function TaskCard({
  task,
  isPM,
  dragging,
  onOpen,
  onPriority,
  onStatus,
  onDragStart,
  onDragEnd,
}: TaskCardProps) {
  const member = TEAM.find((m) => m.id === task.assigneeId);
  const columnIndex = STATUS_ORDER.indexOf(task.status);
  const overdue = isOverdue(task.dueDate, task.status);
  const soon = isDueSoon(task.dueDate, task.status);
  const isCompleted = task.status === 'completed';

  const moveTo = (delta: number) => {
    const next = STATUS_ORDER[columnIndex + delta];
    if (next) onStatus(task.id, next);
  };

  return (
    <article
      draggable
      onDragStart={(event) => {
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', task.id);
        onDragStart();
      }}
      onDragEnd={onDragEnd}
      onClick={() => onOpen(task)}
      className={`group cursor-grab rounded-xl border border-line bg-surface p-3 transition active:cursor-grabbing hover:border-line-strong hover:bg-surface-2 ${
        dragging ? 'opacity-40' : ''
      }`}
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <PriorityControl task={task} onChange={(priority) => onPriority(task.id, priority)} />
        <div className="flex gap-0.5 opacity-0 transition group-hover:opacity-100 focus-within:opacity-100">
          <button
            type="button"
            aria-label="Mover a estado anterior"
            title="Mover a estado anterior"
            disabled={columnIndex === 0}
            onClick={(event) => {
              event.stopPropagation();
              moveTo(-1);
            }}
            className="rounded-md border border-line p-1 text-ink-3 transition hover:border-line-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label="Mover a estado siguiente"
            title="Mover a estado siguiente"
            disabled={columnIndex === STATUS_ORDER.length - 1}
            onClick={(event) => {
              event.stopPropagation();
              moveTo(1);
            }}
            className="rounded-md border border-line p-1 text-ink-3 transition hover:border-line-strong hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <h3
        className={`text-[13px] font-medium leading-snug ${
          isCompleted ? 'text-ink-3 line-through' : 'text-ink'
        }`}
      >
        {task.title}
      </h3>
      {task.description && (
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-3">{task.description}</p>
      )}

      <div className="mt-3 flex items-center gap-2 border-t border-line/70 pt-2.5">
        {isPM && member && (
          <span className="flex min-w-0 items-center gap-1.5">
            <Avatar member={member} size={20} />
            <span className="truncate text-[11px] text-ink-2">{member.name}</span>
          </span>
        )}
        <span
          className={`ml-auto flex shrink-0 items-center gap-1 text-[11px] font-medium ${
            overdue ? 'text-high' : soon ? 'text-pending' : 'text-ink-3'
          }`}
          title={overdue ? 'Tarea vencida' : 'Fecha límite'}
        >
          {formatDue(task.dueDate)}
        </span>
      </div>
    </article>
  );
}
