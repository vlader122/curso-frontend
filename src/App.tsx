import { useEffect, useState } from 'react';
import { EmptyState } from './components/EmptyState';
import { Header } from './components/Header';
import { TaskBoard } from './components/TaskBoard';
import { TaskDrawer } from './components/TaskDrawer';
import { TaskList } from './components/TaskList';
import { ToastProvider, useToast } from './components/Toasts';
import { Toolbar } from './components/Toolbar';
import { useTaskManager } from './hooks/useTaskManager';
import type { Task, TaskDraft } from './types';

function Workspace() {
  const manager = useTaskManager();
  const toast = useToast();
  const [drawer, setDrawer] = useState<{ open: boolean; task: Task | null }>({
    open: false,
    task: null,
  });

  const openCreate = () => setDrawer({ open: true, task: null });
  const openEdit = (task: Task) => setDrawer({ open: true, task });
  const closeDrawer = () => setDrawer((prev) => ({ ...prev, open: false }));

  const handleSave = (draft: TaskDraft) => {
    const finalDraft = manager.isPM ? draft : { ...draft, assigneeId: manager.activeUser.id };
    if (drawer.task) {
      manager.updateTask(drawer.task.id, finalDraft);
      toast('Cambios guardados');
    } else {
      manager.createTask(finalDraft);
      toast('Tarea creada correctamente');
    }
    closeDrawer();
  };

  const handleDelete = (id: string) => {
    manager.deleteTask(id);
    toast('Tarea eliminada');
    closeDrawer();
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement;
      if (isTyping || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === 'n' || event.key === 'N') {
        event.preventDefault();
        setDrawer({ open: true, task: null });
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showEmpty = manager.tasks.length === 0;

  return (
    <div className="min-h-screen">
      <Header
        activeUser={manager.activeUser}
        isPM={manager.isPM}
        counters={manager.counters}
        onSelectUser={manager.selectUser}
        onNewTask={openCreate}
      />

      <Toolbar
        filters={manager.filters}
        onPatch={manager.patchFilters}
        view={manager.view}
        onView={manager.setView}
        isPM={manager.isPM}
        resultCount={manager.tasks.length}
        scopedCount={manager.scopedCount}
        counters={manager.counters}
      />

      <main className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6">
        {showEmpty ? (
          <div className="rounded-xl border border-line bg-surface/40">
            <EmptyState
              hasAnyTask={manager.scopedCount > 0}
              filtersActive={manager.hasActiveFilters}
              isPM={manager.isPM}
              onResetFilters={manager.resetFilters}
              onNewTask={openCreate}
            />
          </div>
        ) : manager.view === 'list' ? (
          <TaskList
            tasks={manager.tasks}
            isPM={manager.isPM}
            onOpen={openEdit}
            onStatus={manager.setStatus}
            onPriority={manager.setPriority}
          />
        ) : (
          <TaskBoard
            tasks={manager.tasks}
            isPM={manager.isPM}
            onOpen={openEdit}
            onStatus={manager.setStatus}
            onPriority={manager.setPriority}
          />
        )}
      </main>

      <footer className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 pb-8 pt-1 text-[11px] text-ink-3 sm:px-6">
        <span>
          Prototipo UI/UX · Estado en memoria (mock JSON) — al recargar la página vuelve al estado
          inicial. Atajo: <kbd className="rounded border border-line px-1 py-0.5">N</kbd> para nueva
          tarea.
        </span>
        <button
          type="button"
          onClick={() => {
            manager.resetDemoData();
            toast('Datos de prueba restablecidos');
          }}
          className="underline-offset-2 transition hover:text-ink-2 hover:underline"
        >
          Restablecer datos
        </button>
      </footer>

      <TaskDrawer
        open={drawer.open}
        task={drawer.task}
        activeUser={manager.activeUser}
        members={manager.isPM ? manager.members : [manager.activeUser]}
        isPM={manager.isPM}
        onClose={closeDrawer}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <Workspace />
    </ToastProvider>
  );
}
