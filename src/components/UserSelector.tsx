import { Check, ChevronDown } from 'lucide-react';
import { TEAM } from '../data/mockData';
import type { Member } from '../types';
import { Avatar } from './Avatar';
import { Menu } from './Menu';

interface UserSelectorProps {
  activeUser: Member;
  isPM: boolean;
  onSelect: (id: string) => void;
}

export function UserSelector({ activeUser, isPM, onSelect }: UserSelectorProps) {
  const managers = TEAM.filter((member) => member.isManager);
  const members = TEAM.filter((member) => !member.isManager);

  const renderRow = (member: Member, close: () => void) => {
    const isActive = member.id === activeUser.id;
    return (
      <button
        key={member.id}
        type="button"
        onClick={() => {
          onSelect(member.id);
          close();
        }}
        className={`flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left transition ${
          isActive ? 'bg-accent/15' : 'hover:bg-surface-3'
        }`}
      >
        <Avatar member={member} size={26} />
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-[13px] font-medium text-ink">{member.name}</span>
          <span className="block truncate text-[11px] text-ink-3">{member.role}</span>
        </span>
        {isActive && <Check className="h-3.5 w-3.5 shrink-0 text-accent-2" />}
      </button>
    );
  };

  return (
    <Menu
      align="right"
      panelClassName="w-64"
      button={
        <button
          type="button"
          className="flex h-9 items-center gap-2 rounded-lg border border-line bg-surface pl-1.5 pr-2.5 transition hover:bg-surface-2 focus:outline-none focus:ring-2 focus:ring-accent/30"
        >
          <Avatar member={activeUser} size={24} />
          <span className="hidden leading-tight sm:block">
            <span className="block text-[13px] font-medium text-ink">{activeUser.name}</span>
            <span className="block text-[10.5px] text-ink-3">
              {isPM ? 'Vista PM · todo el equipo' : 'Vista miembro · mis tareas'}
            </span>
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-ink-3" />
        </button>
      }
    >
      {(close) => (
        <div>
          <div className="px-2 pb-1 pt-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-3">
            Project Manager
          </div>
          {managers.map((member) => renderRow(member, close))}
          <div className="my-1 border-t border-line" />
          <div className="px-2 pb-1 pt-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-3">
            Miembros del equipo
          </div>
          {members.map((member) => renderRow(member, close))}
          <div className="mt-1 border-t border-line px-2 py-2 text-[11px] leading-relaxed text-ink-3">
            Cambia de usuario para probar cómo cambia la visibilidad de tareas en tiempo real.
          </div>
        </div>
      )}
    </Menu>
  );
}
