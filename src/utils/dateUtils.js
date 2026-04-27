import { format, formatDistanceToNow, isPast, isToday, isTomorrow } from 'date-fns';

export function formatDate(dateStr) {
  if (!dateStr) return null;
  try {
    return format(new Date(dateStr), 'MMM d, yyyy');
  } catch {
    return dateStr;
  }
}

export function formatDateTime(dateStr) {
  if (!dateStr) return null;
  try {
    return format(new Date(dateStr), 'MMM d, yyyy h:mm a');
  } catch {
    return dateStr;
  }
}

export function formatRelative(dateStr) {
  if (!dateStr) return null;
  try {
    return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
  } catch {
    return dateStr;
  }
}

export function isOverdue(dateStr, status) {
  if (!dateStr || status === 'completed') return false;
  try {
    return isPast(new Date(dateStr));
  } catch {
    return false;
  }
}

export function deadlineLabel(dateStr) {
  if (!dateStr) return null;
  try {
    const d = new Date(dateStr);
    if (isToday(d)) return 'Due today';
    if (isTomorrow(d)) return 'Due tomorrow';
    if (isPast(d)) return `Overdue · ${formatDate(dateStr)}`;
    return `Due ${formatDate(dateStr)}`;
  } catch {
    return dateStr;
  }
}

export function nowISO() {
  return new Date().toISOString();
}

export function toInputDatetimeLocal(isoStr) {
  if (!isoStr) return '';
  try {
    const d = new Date(isoStr);
    return format(d, "yyyy-MM-dd'T'HH:mm");
  } catch {
    return '';
  }
}
