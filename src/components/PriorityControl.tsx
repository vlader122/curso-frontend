import { Check, ChevronDown } from 'lucide-react';
import { PRIORITY_META, PRIORITY_ORDER } from '../lib/taskMeta';
import type { Priority, Task } from '../types';
import { Menu } from './Menu';

interface PriorityControlProps {
  task: Task;
  onChange: (priority: Priority) => void;
}

export function PriorityControl({ task, onChange }: PriorityControlProps) {
  const meta = PRIORITY_META[task.priority];

  return (
    <span className="block" onClick={(event) => event.stopPropagation()}>
      <Menu
        align="left"
        panelClassName="w-32"
        button={
          <button
            type="button"
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition hover:brightness-125 ${meta.badge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
            {meta.label}
            <ChevronDown className="h-3 w-3 opacity-70" />
          </button>
        }
      >
        {(close) =>
          PRIORITY_ORDER.map((priority) => {
            const option = PRIORITY_META[priority];
            const isActive = priority === task.priority;
            return (
              <button
                key={priority}
                type="button"
                onClick={() => {
                  onChange(priority);
                  close();
                }}
                className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs transition ${
                  isActive
                    ? 'bg-surface-3 text-ink'
                    : 'text-ink-2 hover:bg-surface-3 hover:text-ink'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${option.dot}`} />
                {option.label}
                {isActive && <Check className="ml-auto h-3.5 w-3.5 text-accent-2" />}
              </button>
            );
          })
        }
      </Menu>
    </span>
  );
}
