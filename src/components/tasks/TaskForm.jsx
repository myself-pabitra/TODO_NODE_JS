import React, { useState, useEffect } from 'react';
import useTaskStore from '../../store/taskStore';
import { toInputDatetimeLocal } from '../../utils/dateUtils';

const initialState = {
  title: '',
  description: '',
  priority: 'medium',
  status: 'pending',
  deadline: '',
};

export default function TaskForm({ task, onClose }) {
  const addTask = useTaskStore((s) => s.addTask);
  const editTask = useTaskStore((s) => s.editTask);
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});

  const isEditing = !!task;

  useEffect(() => {
    if (task) {
      setForm({
        title:       task.title || '',
        description: task.description || '',
        priority:    task.priority || 'medium',
        status:      task.status || 'pending',
        deadline:    toInputDatetimeLocal(task.deadline) || '',
      });
    } else {
      setForm(initialState);
    }
  }, [task]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const data = {
      ...form,
      deadline: form.deadline ? new Date(form.deadline).toISOString() : null,
    };

    if (isEditing) {
      editTask(task.id, data);
    } else {
      addTask(data);
    }
    onClose();
  };

  const priorities = [
    { value: 'low',    label: 'Low',    color: 'bg-emerald-500' },
    { value: 'medium', label: 'Medium', color: 'bg-amber-500' },
    { value: 'high',   label: 'High',   color: 'bg-red-500' },
  ];

  const statuses = [
    { value: 'pending',     label: 'Pending' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'completed',   label: 'Completed' },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Title */}
      <div>
        <label htmlFor="task-title" className="label">Title *</label>
        <input
          id="task-title"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="What needs to be done?"
          className={`input ${errors.title ? 'ring-2 ring-red-500 border-red-500' : ''}`}
          autoFocus
        />
        {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="task-desc" className="label">Description</label>
        <textarea
          id="task-desc"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Add more details..."
          rows={3}
          className="input resize-none"
        />
      </div>

      {/* Priority */}
      <div>
        <label className="label">Priority</label>
        <div className="flex gap-2">
          {priorities.map((p) => (
            <button
              type="button"
              key={p.value}
              onClick={() => setForm((prev) => ({ ...prev, priority: p.value }))}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 transition-all duration-200 font-medium text-sm
                ${form.priority === p.value
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300'
                  : 'border-slate-200 dark:border-gray-700 hover:border-slate-300 dark:hover:border-gray-600 text-slate-600 dark:text-gray-400'
                }`}
            >
              <span className={`w-2.5 h-2.5 rounded-full ${p.color}`} />
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Status (only if editing) */}
      {isEditing && (
        <div>
          <label htmlFor="task-status" className="label">Status</label>
          <select
            id="task-status"
            name="status"
            value={form.status}
            onChange={handleChange}
            className="input"
          >
            {statuses.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
      )}

      {/* Deadline */}
      <div>
        <label htmlFor="task-deadline" className="label">Deadline</label>
        <input
          id="task-deadline"
          name="deadline"
          type="datetime-local"
          value={form.deadline}
          onChange={handleChange}
          className="input"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <button type="button" onClick={onClose} className="btn-secondary">
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          {isEditing ? 'Save Changes' : 'Create Task'}
        </button>
      </div>
    </form>
  );
}
