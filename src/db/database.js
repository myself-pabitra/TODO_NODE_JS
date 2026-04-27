import initSqlJs from 'sql.js';
import { saveDBToIDB, loadDBFromIDB } from './indexedDB';
import {
  CREATE_TASKS_TABLE,
  INSERT_TASK,
  SELECT_ALL_TASKS,
  SELECT_TASK_BY_ID,
  UPDATE_TASK,
  UPDATE_TASK_STATUS,
  UPDATE_SORT_ORDER,
  DELETE_TASK,
  DELETE_ALL_TASKS,
  COUNT_TASKS,
} from './queries';

let db = null;
let saveTimer = null;

// Debounced auto-save to IndexedDB
function scheduleSave() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    if (db) {
      const data = db.export();
      await saveDBToIDB(data);
    }
  }, 500);
}

// Row → object helper
function rowsToObjects(result) {
  if (!result || result.length === 0) return [];
  const { columns, values } = result[0];
  return values.map((row) =>
    Object.fromEntries(columns.map((col, i) => [col, row[i]]))
  );
}

export async function initDB() {
  if (db) return db;

  const SQL = await initSqlJs({
    locateFile: () => '/sql-wasm.wasm',
  });

  const saved = await loadDBFromIDB();
  if (saved) {
    db = new SQL.Database(saved);
  } else {
    db = new SQL.Database();
  }

  // Always ensure table exists
  db.run(CREATE_TASKS_TABLE);
  scheduleSave();

  return db;
}

export function getDB() {
  if (!db) throw new Error('Database not initialized. Call initDB() first.');
  return db;
}

export function getAllTasks() {
  const result = db.exec(SELECT_ALL_TASKS);
  return rowsToObjects(result);
}

export function getTaskById(id) {
  const stmt = db.prepare(SELECT_TASK_BY_ID);
  stmt.bind({ ':id': id });
  const rows = [];
  while (stmt.step()) rows.push(stmt.getAsObject());
  stmt.free();
  return rows[0] || null;
}

export function insertTask(task) {
  const stmt = db.prepare(INSERT_TASK);
  stmt.run({
    ':id':          task.id,
    ':title':       task.title,
    ':description': task.description || '',
    ':priority':    task.priority || 'medium',
    ':status':      task.status || 'pending',
    ':deadline':    task.deadline || null,
    ':created_at':  task.created_at,
    ':updated_at':  task.updated_at,
    ':sort_order':  task.sort_order ?? 0,
  });
  stmt.free();
  scheduleSave();
}

export function updateTask(task) {
  const stmt = db.prepare(UPDATE_TASK);
  stmt.run({
    ':id':          task.id,
    ':title':       task.title,
    ':description': task.description || '',
    ':priority':    task.priority,
    ':status':      task.status,
    ':deadline':    task.deadline || null,
    ':updated_at':  new Date().toISOString(),
  });
  stmt.free();
  scheduleSave();
}

export function updateTaskStatus(id, status) {
  const stmt = db.prepare(UPDATE_TASK_STATUS);
  stmt.run({ ':id': id, ':status': status, ':updated_at': new Date().toISOString() });
  stmt.free();
  scheduleSave();
}

export function updateSortOrder(id, sortOrder) {
  const stmt = db.prepare(UPDATE_SORT_ORDER);
  stmt.run({ ':id': id, ':sort_order': sortOrder });
  stmt.free();
  scheduleSave();
}

export function deleteTask(id) {
  const stmt = db.prepare(DELETE_TASK);
  stmt.run({ ':id': id });
  stmt.free();
  scheduleSave();
}

export function deleteAllTasks() {
  db.run(DELETE_ALL_TASKS);
  scheduleSave();
}

export function getTaskStats() {
  const now = new Date().toISOString();
  const stmt = db.prepare(COUNT_TASKS);
  stmt.bind({ ':now': now });
  let row = {};
  if (stmt.step()) row = stmt.getAsObject();
  stmt.free();
  return {
    total:       row.total || 0,
    completed:   row.completed || 0,
    pending:     row.pending || 0,
    in_progress: row.in_progress || 0,
    overdue:     row.overdue || 0,
  };
}

export function exportDBFile() {
  const data = db.export();
  return new Blob([data], { type: 'application/x-sqlite3' });
}

export async function importDBFile(arrayBuffer) {
  const SQL = await initSqlJs({
    locateFile: () => '/sql-wasm.wasm',
  });
  db = new SQL.Database(new Uint8Array(arrayBuffer));
  db.run(CREATE_TASKS_TABLE);
  scheduleSave();
}
