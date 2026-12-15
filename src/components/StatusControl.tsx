import { Check, ChevronDown } from 'lucide-react';
import { STATUS_META, STATUS_ORDER } from '../lib/taskMeta';
import type { Status, Task } from '../types';
import { Menu } from './Menu';

interface StatusControlProps {
  task: Task;
  onChange: (status: Status) => void;
  fixedWidth?: boolean;
}

export function StatusControl({ task, onChange, fixedWidth = false }: StatusControlProps) {
  const meta = STATUS_META[task.status];

  return (
    <span className="block" onClick={(event) => event.stopPropagation()}>
      <Menu
        align="right"
        panelClassName="w-40"
        button={
          <button
            type="button"
            className={`flex items-center justify-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition hover:brightness-125 ${meta.badge} ${
              fixedWidth ? 'min-w-[118px]' : ''
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
            {meta.label}
            <ChevronDown className="h-3 w-3 opacity-70" />
          </button>
        }
      >
        {(close) =>
          STATUS_ORDER.map((status) => {
            const option = STATUS_META[status];
            const isActive = status === task.status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => {
                  onChange(status);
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
