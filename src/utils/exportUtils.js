import { getAllTasks, insertTask, deleteAllTasks } from '../db/database';
import { exportDBFile } from '../db/database';
import { nowISO } from './dateUtils';
import { v4 as uuidv4 } from 'uuid';

// ── JSON Export ─────────────────────────────────────────────────────────────
export function exportJSON(tasks) {
  const payload = JSON.stringify(tasks, null, 2);
  downloadFile(payload, 'tasks.json', 'application/json');
}

// ── CSV Export ───────────────────────────────────────────────────────────────
export function exportCSV(tasks) {
  if (!tasks.length) return;
  const headers = Object.keys(tasks[0]);
  const rows = tasks.map((t) =>
    headers.map((h) => JSON.stringify(t[h] ?? '')).join(',')
  );
  const csv = [headers.join(','), ...rows].join('\n');
  downloadFile(csv, 'tasks.csv', 'text/csv');
}

// ── SQLite DB Export ─────────────────────────────────────────────────────────
export function exportSQLiteDB() {
  const blob = exportDBFile();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'tasks.sqlite';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ── JSON Import ───────────────────────────────────────────────────────────────
export async function importJSON(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        const tasks = Array.isArray(data) ? data : [];
        resolve(tasks);
      } catch {
        reject(new Error('Invalid JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

// ── SQLite DB Import ──────────────────────────────────────────────────────────
export async function importSQLiteDB(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsArrayBuffer(file);
  });
}

// ── Helper ────────────────────────────────────────────────────────────────────
function downloadFile(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ── Merge imported tasks into DB ──────────────────────────────────────────────
export function mergeImportedTasks(importedTasks) {
  const existing = getAllTasks();
  const existingIds = new Set(existing.map((t) => t.id));
  const newTasks = [];
  for (const t of importedTasks) {
    const id = existingIds.has(t.id) ? uuidv4() : (t.id || uuidv4());
    const now = nowISO();
    const task = {
      id,
      title:       t.title || 'Untitled',
      description: t.description || '',
      priority:    ['low','medium','high'].includes(t.priority) ? t.priority : 'medium',
      status:      ['pending','in-progress','completed'].includes(t.status) ? t.status : 'pending',
      deadline:    t.deadline || null,
      created_at:  t.created_at || now,
      updated_at:  now,
      sort_order:  t.sort_order ?? 0,
    };
    insertTask(task);
    newTasks.push(task);
  }
  return newTasks;
}
