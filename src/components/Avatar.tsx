import type { Member } from '../types';

interface AvatarProps {
  member: Member;
  size?: number;
  className?: string;
}

export function Avatar({ member, size = 24, className = '' }: AvatarProps) {
  return (
    <span
      title={`${member.name} · ${member.role}`}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white ring-1 ring-white/10 ${className}`}
      style={{
        backgroundColor: member.color,
        width: size,
        height: size,
        fontSize: Math.round(size * 0.38),
      }}
    >
      {member.initials}
    </span>
  );
}
