import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import {
  getAllTasks,
  insertTask,
  updateTask,
  updateTaskStatus,
  updateSortOrder,
  deleteTask,
  getTaskStats,
} from '../db/database';
import { nowISO } from '../utils/dateUtils';
import { PRIORITY_ORDER, STATUS_ORDER } from '../utils/priorityUtils';

const useTaskStore = create((set, get) => ({
  tasks:    [],
  stats:    { total: 0, completed: 0, pending: 0, in_progress: 0, overdue: 0 },
  loading:  true,
  error:    null,

  // Filters & Search
  searchQuery:    '',
  filterStatus:   'all',
  filterPriority: 'all',
  filterDeadline: 'all', // all | today | week | overdue
  sortBy:         'order', // order | date | priority | status | deadline

  setSearchQuery:    (q)  => set({ searchQuery: q }),
  setFilterStatus:   (s)  => set({ filterStatus: s }),
  setFilterPriority: (p)  => set({ filterPriority: p }),
  setFilterDeadline: (d)  => set({ filterDeadline: d }),
  setSortBy:         (s)  => set({ sortBy: s }),

  // Load all tasks from SQLite
  loadTasks: () => {
    try {
      const tasks = getAllTasks();
      const stats = getTaskStats();
      set({ tasks, stats, loading: false, error: null });
    } catch (err) {
      set({ error: err.message, loading: false });
    }
  },

  // Create a new task
  addTask: (data) => {
    const { tasks } = get();
    const now = nowISO();
    const task = {
      id:          uuidv4(),
      title:       data.title.trim(),
      description: data.description?.trim() || '',
      priority:    data.priority || 'medium',
      status:      data.status   || 'pending',
      deadline:    data.deadline || null,
      created_at:  now,
      updated_at:  now,
      sort_order:  tasks.length,
    };
    insertTask(task);
    const stats = getTaskStats();
    set({ tasks: [task, ...tasks], stats });
    return task;
  },

  // Update a task
  editTask: (id, data) => {
    updateTask({ id, ...data });
    const updated = getAllTasks();
    const stats = getTaskStats();
    set({ tasks: updated, stats });
  },

  // Toggle / set status
  setStatus: (id, status) => {
    updateTaskStatus(id, status);
    const { tasks } = get();
    const tasks2 = tasks.map((t) => t.id === id ? { ...t, status, updated_at: nowISO() } : t);
    const stats = getTaskStats();
    set({ tasks: tasks2, stats });
  },

  // Delete one task
  removeTask: (id) => {
    deleteTask(id);
    const { tasks } = get();
    const tasks2 = tasks.filter((t) => t.id !== id);
    const stats = getTaskStats();
    set({ tasks: tasks2, stats });
  },

  // Reorder via drag-and-drop
  reorderTasks: (activeId, overId) => {
    const { tasks } = get();
    const oldIndex = tasks.findIndex((t) => t.id === activeId);
    const newIndex = tasks.findIndex((t) => t.id === overId);
    if (oldIndex === -1 || newIndex === -1 || oldIndex === newIndex) return;

    const reordered = [...tasks];
    const [moved] = reordered.splice(oldIndex, 1);
    reordered.splice(newIndex, 0, moved);

    reordered.forEach((t, i) => {
      if (t.sort_order !== i) {
        updateSortOrder(t.id, i);
        t.sort_order = i;
      }
    });
    set({ tasks: reordered });
  },

  // Reload after import
  reloadTasks: () => {
    const tasks = getAllTasks();
    const stats = getTaskStats();
    set({ tasks, stats, loading: false });
  },

  // Derived: filtered + sorted tasks
  getFilteredTasks: () => {
    const { tasks, searchQuery, filterStatus, filterPriority, filterDeadline, sortBy } = get();
    const now = new Date();

    let filtered = tasks.filter((t) => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!t.title.toLowerCase().includes(q) && !t.description?.toLowerCase().includes(q)) return false;
      }
      if (filterStatus !== 'all' && t.status !== filterStatus) return false;
      if (filterPriority !== 'all' && t.priority !== filterPriority) return false;
      if (filterDeadline !== 'all') {
        if (!t.deadline) return false;
        const d = new Date(t.deadline);
        if (filterDeadline === 'today') {
          if (d.toDateString() !== now.toDateString()) return false;
        } else if (filterDeadline === 'week') {
          const weekEnd = new Date(now); weekEnd.setDate(now.getDate() + 7);
          if (d < now || d > weekEnd) return false;
        } else if (filterDeadline === 'overdue') {
          if (d >= now || t.status === 'completed') return false;
        }
      }
      return true;
    });

    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.created_at) - new Date(a.created_at);
        case 'priority':
          return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
        case 'status':
          return STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
        case 'deadline':
          if (!a.deadline) return 1;
          if (!b.deadline) return -1;
          return new Date(a.deadline) - new Date(b.deadline);
        default:
          return (a.sort_order ?? 0) - (b.sort_order ?? 0);
      }
    });

    return filtered;
  },
}));

export default useTaskStore;
