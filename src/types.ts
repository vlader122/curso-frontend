export type Status = 'pending' | 'in_progress' | 'completed';
export type Priority = 'high' | 'medium' | 'low';
export type SortKey = 'priority' | 'dueDate';
export type ViewMode = 'list' | 'board';

export type StatusFilter = Status | 'all';
export type PriorityFilter = Priority | 'all';

export interface Member {
  id: string;
  name: string;
  role: string;
  initials: string;
  color: string;
  isManager?: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  assigneeId: string;
  dueDate: string;
  createdAt: string;
}

export interface TaskDraft {
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  assigneeId: string;
  dueDate: string;
}

export interface Filters {
  search: string;
  status: StatusFilter;
  priority: PriorityFilter;
  memberId: string;
  sort: SortKey;
}
