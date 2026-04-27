export const CREATE_TASKS_TABLE = `
  CREATE TABLE IF NOT EXISTS tasks (
    id          TEXT PRIMARY KEY,
    title       TEXT NOT NULL,
    description TEXT DEFAULT '',
    priority    TEXT DEFAULT 'medium' CHECK(priority IN ('low','medium','high')),
    status      TEXT DEFAULT 'pending' CHECK(status IN ('pending','in-progress','completed')),
    deadline    TEXT,
    created_at  TEXT NOT NULL,
    updated_at  TEXT NOT NULL,
    sort_order  INTEGER DEFAULT 0
  );
`;

export const INSERT_TASK = `
  INSERT INTO tasks (id, title, description, priority, status, deadline, created_at, updated_at, sort_order)
  VALUES (:id, :title, :description, :priority, :status, :deadline, :created_at, :updated_at, :sort_order);
`;

export const SELECT_ALL_TASKS = `
  SELECT * FROM tasks ORDER BY sort_order ASC, created_at DESC;
`;

export const SELECT_TASK_BY_ID = `
  SELECT * FROM tasks WHERE id = :id;
`;

export const UPDATE_TASK = `
  UPDATE tasks SET
    title       = :title,
    description = :description,
    priority    = :priority,
    status      = :status,
    deadline    = :deadline,
    updated_at  = :updated_at
  WHERE id = :id;
`;

export const UPDATE_TASK_STATUS = `
  UPDATE tasks SET status = :status, updated_at = :updated_at WHERE id = :id;
`;

export const UPDATE_SORT_ORDER = `
  UPDATE tasks SET sort_order = :sort_order WHERE id = :id;
`;

export const DELETE_TASK = `
  DELETE FROM tasks WHERE id = :id;
`;

export const DELETE_ALL_TASKS = `
  DELETE FROM tasks;
`;

export const COUNT_TASKS = `
  SELECT
    COUNT(*) as total,
    SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
    SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
    SUM(CASE WHEN status = 'in-progress' THEN 1 ELSE 0 END) as in_progress,
    SUM(CASE WHEN deadline < :now AND status != 'completed' THEN 1 ELSE 0 END) as overdue
  FROM tasks;
`;
