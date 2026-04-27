import React, { useEffect, useState } from 'react';
import { initDB } from './db/database';
import useThemeStore from './store/themeStore';
import useTaskStore from './store/taskStore';
import useModal from './hooks/useModal';
import Header from './components/layout/Header';
import Dashboard from './components/dashboard/Dashboard';
import TaskFilters from './components/tasks/TaskFilters';
import TaskList from './components/tasks/TaskList';
import TaskForm from './components/tasks/TaskForm';
import ImportExport from './components/importexport/ImportExport';
import Modal from './components/common/Modal';
import { Plus, Database, Loader2 } from 'lucide-react';

export default function App() {
  const [dbReady, setDbReady] = useState(false);
  const [dbError, setDbError] = useState(null);
  const [view, setView] = useState('tasks');

  const applyTheme = useThemeStore((s) => s.applyTheme);
  const loadTasks = useTaskStore((s) => s.loadTasks);
  const stats = useTaskStore((s) => s.stats);

  const taskModal = useModal();
  const importExportModal = useModal();

  // Init DB + theme
  useEffect(() => {
    applyTheme();
    initDB()
      .then(() => {
        setDbReady(true);
        loadTasks();
      })
      .catch((err) => {
        setDbError(err.message);
      });
  }, []);

  // Loading screen
  if (!dbReady && !dbError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-gray-950 transition-colors">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-2xl shadow-primary-500/30 mb-6 animate-pulse">
          <Database size={28} className="text-white" />
        </div>
        <div className="flex items-center gap-3">
          <Loader2 className="animate-spin text-primary-500" size={20} />
          <p className="text-slate-600 dark:text-gray-400 font-medium">Initializing SQLite database...</p>
        </div>
      </div>
    );
  }

  // Error screen
  if (dbError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-gray-950 p-4">
        <div className="card p-8 max-w-md text-center">
          <div className="w-14 h-14 rounded-2xl bg-red-100 dark:bg-red-950/40 flex items-center justify-center mx-auto mb-4">
            <Database size={24} className="text-red-500" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Database Error</h2>
          <p className="text-sm text-slate-600 dark:text-gray-400 mb-4">{dbError}</p>
          <button onClick={() => window.location.reload()} className="btn-primary">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-950 transition-colors duration-300">
      <Header view={view} setView={setView} onImportExport={() => importExportModal.open()} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {view === 'dashboard' ? (
          <Dashboard />
        ) : (
          <div className="space-y-6">
            {/* Top bar */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">My Tasks</h2>
                <p className="text-sm text-slate-500 dark:text-gray-500 mt-0.5">
                  {stats.total} total · {stats.completed} completed · {stats.pending} pending
                </p>
              </div>
              <button id="add-task-btn" onClick={() => taskModal.open(null)} className="btn-primary">
                <Plus size={18} />
                <span className="hidden sm:inline">Add Task</span>
              </button>
            </div>

            <TaskFilters />
            <TaskList onEditTask={(task) => taskModal.open(task)} />
          </div>
        )}
      </main>

      {/* Task Create/Edit Modal */}
      <Modal
        isOpen={taskModal.isOpen}
        onClose={taskModal.close}
        title={taskModal.data ? 'Edit Task' : 'Create Task'}
      >
        <TaskForm task={taskModal.data} onClose={taskModal.close} />
      </Modal>

      {/* Import/Export Modal */}
      <Modal
        isOpen={importExportModal.isOpen}
        onClose={importExportModal.close}
        title="Import / Export"
        wide
      >
        <ImportExport onClose={importExportModal.close} />
      </Modal>
    </div>
  );
}
