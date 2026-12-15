import { TEAM } from '../data/mockData';
import { formatDue, isDueSoon, isOverdue } from '../lib/format';
import type { Priority, Status, Task } from '../types';
import { Avatar } from './Avatar';
import { PriorityControl } from './PriorityControl';
import { StatusControl } from './StatusControl';

interface TaskListProps {
  tasks: Task[];
  isPM: boolean;
  onOpen: (task: Task) => void;
  onStatus: (id: string, status: Status) => void;
  onPriority: (id: string, priority: Priority) => void;
}

export function TaskList({ tasks, isPM, onOpen, onStatus, onPriority }: TaskListProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface/40 divide-y divide-line/60">
      <div className="hidden items-center gap-3 bg-surface/60 px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-ink-3 sm:flex sm:px-4">
        <div className="w-[78px] shrink-0">Prioridad</div>
        <div className="flex-1">Tarea</div>
        <div className="hidden w-[180px] shrink-0 lg:block">Responsable</div>
        <div className="hidden w-[84px] shrink-0 sm:block">Vencimiento</div>
        <div className="w-[118px] shrink-0">Estado</div>
      </div>

      {tasks.map((task) => {
        const member = TEAM.find((m) => m.id === task.assigneeId);
        const overdue = isOverdue(task.dueDate, task.status);
        const soon = isDueSoon(task.dueDate, task.status);
        const isCompleted = task.status === 'completed';

        return (
          <div
            key={task.id}
            role="button"
            tabIndex={0}
            onClick={() => onOpen(task)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onOpen(task);
              }
            }}
            className="flex cursor-pointer items-center gap-3 px-3 py-2.5 transition-colors hover:bg-surface-2/70 focus-visible:bg-surface-2/70 focus-visible:outline-none sm:px-4"
          >
            <div className="shrink-0">
              <PriorityControl task={task} onChange={(priority) => onPriority(task.id, priority)} />
            </div>

            <div className="min-w-0 flex-1">
              <div
                className={`truncate text-sm font-medium ${
                  isCompleted ? 'text-ink-3 line-through' : 'text-ink'
                }`}
                title={task.title}
              >
                {task.title}
              </div>
              <div className="mt-0.5 hidden truncate text-xs text-ink-3 md:block">
                {task.description}
              </div>
            </div>

            {isPM && member && (
              <div className="hidden w-[180px] shrink-0 items-center gap-2 lg:flex">
                <Avatar member={member} size={22} />
                <span className="truncate text-[13px] text-ink-2">{member.name}</span>
              </div>
            )}

            <div
              className={`hidden w-[84px] shrink-0 text-xs font-medium sm:block ${
                overdue ? 'text-high' : soon ? 'text-pending' : 'text-ink-3'
              }`}
              title={overdue ? 'Tarea vencida' : undefined}
            >
              {formatDue(task.dueDate)}
            </div>

            <div className="shrink-0">
              <StatusControl
                task={task}
                fixedWidth
                onChange={(status) => onStatus(task.id, status)}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
