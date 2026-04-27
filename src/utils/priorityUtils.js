export const PRIORITY_CONFIG = {
  high: {
    label: 'High',
    badgeClass: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
    dotClass: 'bg-red-500',
    borderClass: 'border-l-red-500',
  },
  medium: {
    label: 'Medium',
    badgeClass: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
    dotClass: 'bg-amber-500',
    borderClass: 'border-l-amber-500',
  },
  low: {
    label: 'Low',
    badgeClass: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
    dotClass: 'bg-emerald-500',
    borderClass: 'border-l-emerald-500',
  },
};

export const STATUS_CONFIG = {
  pending: {
    label: 'Pending',
    badgeClass: 'bg-slate-100 text-slate-600 dark:bg-gray-800 dark:text-slate-400',
    dotClass: 'bg-slate-400',
  },
  'in-progress': {
    label: 'In Progress',
    badgeClass: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
    dotClass: 'bg-blue-500',
  },
  completed: {
    label: 'Completed',
    badgeClass: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
    dotClass: 'bg-emerald-500',
  },
};

export const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };
export const STATUS_ORDER   = { 'in-progress': 0, pending: 1, completed: 2 };
