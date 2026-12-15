import { useMemo, useState } from 'react';
import { DEFAULT_ACTIVE_USER_ID, MOCK_TASKS, TEAM } from '../data/mockData';
import type { Filters, Member, Priority, Status, Task, TaskDraft, ViewMode } from '../types';

const PRIORITY_RANK: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

/**
 * Normaliza texto para búsqueda insensible a mayúsculas y tildes.
 * La ñ se preserva (se reintegra tras descomponer) para que "ñ" no
 * coincida con palabras con "n" corriente y viceversa.
 */
function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/n\u0303/g, 'ñ')
    .replace(/[\u0300-\u036f]/g, '');
}

const INITIAL_FILTERS: Filters = {
  search: '',
  status: 'all',
  priority: 'all',
  memberId: 'all',
  sort: 'priority',
};

export interface Counters {
  pending: number;
  inProgress: number;
  completed: number;
  total: number;
}

export function useTaskManager() {
  const [tasks, setTasks] = useState<Task[]>(() => MOCK_TASKS.map((task) => ({ ...task })));
  const [activeUserId, setActiveUserId] = useState<string>(DEFAULT_ACTIVE_USER_ID);
  const [filters, setFilters] = useState<Filters>(INITIAL_FILTERS);
  const [view, setView] = useState<ViewMode>('list');

  const activeUser: Member = TEAM.find((member) => member.id === activeUserId) ?? TEAM[0];
  const isPM = activeUser.isManager === true;

  const scopedTasks = useMemo(
    () => (isPM ? tasks : tasks.filter((task) => task.assigneeId === activeUserId)),
    [tasks, isPM, activeUserId],
  );

  const filteredTasks = useMemo(() => {
    const query = normalizeText(filters.search.trim());
    return scopedTasks.filter((task) => {
      if (filters.status !== 'all' && task.status !== filters.status) return false;
      if (filters.priority !== 'all' && task.priority !== filters.priority) return false;
      if (isPM && filters.memberId !== 'all' && task.assigneeId !== filters.memberId) return false;
      if (query) {
        const haystack = normalizeText(`${task.title} ${task.description}`);
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [scopedTasks, filters, isPM]);

  const visibleTasks = useMemo(() => {
    const result = [...filteredTasks];
    if (filters.sort === 'priority') {
      result.sort(
        (a, b) =>
          PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority] ||
          a.dueDate.localeCompare(b.dueDate),
      );
    } else {
      result.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    }
    return result;
  }, [filteredTasks, filters.sort]);

  const counters = useMemo<Counters>(
    () => ({
      pending: scopedTasks.filter((task) => task.status === 'pending').length,
      inProgress: scopedTasks.filter((task) => task.status === 'in_progress').length,
      completed: scopedTasks.filter((task) => task.status === 'completed').length,
      total: scopedTasks.length,
    }),
    [scopedTasks],
  );

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.status !== 'all' ||
    filters.priority !== 'all' ||
    (isPM && filters.memberId !== 'all');

  const patchFilters = (patch: Partial<Filters>) =>
    setFilters((prev) => ({ ...prev, ...patch }));

  const resetFilters = () =>
    setFilters((prev) => ({
      ...prev,
      search: '',
      status: 'all',
      priority: 'all',
      memberId: 'all',
    }));

  const selectUser = (id: string) => {
    setActiveUserId(id);
    setFilters((prev) => ({ ...prev, memberId: 'all' }));
  };

  const updateTask = (id: string, patch: Partial<Task>) =>
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, ...patch } : task)));

  const setStatus = (id: string, status: Status) => updateTask(id, { status });
  const setPriority = (id: string, priority: Priority) => updateTask(id, { priority });

  const createTask = (draft: TaskDraft) => {
    const task: Task = {
      id: `T-${Math.floor(Math.random() * 900) + 100}`,
      createdAt: new Date().toISOString(),
      ...draft,
    };
    setTasks((prev) => [task, ...prev]);
    return task;
  };

  const deleteTask = (id: string) => setTasks((prev) => prev.filter((task) => task.id !== id));

  const resetDemoData = () => {
    setTasks(MOCK_TASKS.map((task) => ({ ...task })));
    resetFilters();
  };

  return {
    tasks: visibleTasks,
    counters,
    scopedCount: scopedTasks.length,
    members: TEAM,
    filters,
    patchFilters,
    resetFilters,
    hasActiveFilters,
    view,
    setView,
    activeUser,
    isPM,
    selectUser,
    setStatus,
    setPriority,
    updateTask,
    createTask,
    deleteTask,
    resetDemoData,
  };
}
