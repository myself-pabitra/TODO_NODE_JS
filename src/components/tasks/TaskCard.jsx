import React, { memo } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  GripVertical,
  Clock,
  Pencil,
  Trash2,
  CheckCircle2,
  Circle,
  Timer,
  AlertTriangle,
} from 'lucide-react';
import { PRIORITY_CONFIG, STATUS_CONFIG } from '../../utils/priorityUtils';
import { deadlineLabel, isOverdue, formatRelative } from '../../utils/dateUtils';
import useTaskStore from '../../store/taskStore';

function TaskCard({ task, onEdit }) {
  const setStatus = useTaskStore((s) => s.setStatus);
  const removeTask = useTaskStore((s) => s.removeTask);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const priority = PRIORITY_CONFIG[task.priority];
  const status   = STATUS_CONFIG[task.status];
  const overdue  = isOverdue(task.deadline, task.status);

  const handleStatusCycle = () => {
    const cycle = { pending: 'in-progress', 'in-progress': 'completed', completed: 'pending' };
    setStatus(task.id, cycle[task.status]);
  };

  const StatusIcon =
    task.status === 'completed' ? CheckCircle2
    : task.status === 'in-progress' ? Timer
    : Circle;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`card group border-l-4 ${priority.borderClass} p-4 hover:shadow-md transition-all duration-200 animate-slide-in
        ${isDragging ? 'opacity-50 shadow-xl scale-[1.02]' : ''}
        ${task.status === 'completed' ? 'opacity-70' : ''}
      `}
    >
      <div className="flex items-start gap-3">
        {/* Drag Handle */}
        <button
          {...attributes}
          {...listeners}
          className="mt-1 p-1 rounded-md text-slate-400 dark:text-gray-600 hover:text-slate-600 dark:hover:text-gray-400 hover:bg-slate-100 dark:hover:bg-gray-800 cursor-grab active:cursor-grabbing transition-colors touch-none"
          aria-label="Drag to reorder"
        >
          <GripVertical size={16} />
        </button>

        {/* Status Toggle */}
        <button
          onClick={handleStatusCycle}
          className={`mt-0.5 transition-colors duration-200 ${
            task.status === 'completed'
              ? 'text-emerald-500'
              : task.status === 'in-progress'
              ? 'text-blue-500'
              : 'text-slate-400 dark:text-gray-600 hover:text-slate-600 dark:hover:text-gray-400'
          }`}
          aria-label={`Status: ${status.label}. Click to change.`}
        >
          <StatusIcon size={20} />
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3
              className={`font-semibold text-slate-900 dark:text-white ${
                task.status === 'completed' ? 'line-through text-slate-500 dark:text-gray-500' : ''
              }`}
            >
              {task.title}
            </h3>
            <span className={`badge ${priority.badgeClass}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${priority.dotClass}`} />
              {priority.label}
            </span>
            <span className={`badge ${status.badgeClass}`}>
              {status.label}
            </span>
          </div>

          {task.description && (
            <p className="mt-1 text-sm text-slate-600 dark:text-gray-400 line-clamp-2">
              {task.description}
            </p>
          )}

          <div className="flex items-center gap-4 mt-2 text-xs text-slate-500 dark:text-gray-500">
            {task.deadline && (
              <span className={`flex items-center gap-1 ${overdue ? 'text-red-500 font-semibold' : ''}`}>
                {overdue ? <AlertTriangle size={12} /> : <Clock size={12} />}
                {deadlineLabel(task.deadline)}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Clock size={12} />
              Created {formatRelative(task.created_at)}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => onEdit(task)}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-gray-800 text-slate-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            aria-label="Edit task"
          >
            <Pencil size={15} />
          </button>
          <button
            onClick={() => removeTask(task.id)}
            className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 text-slate-500 dark:text-gray-400 hover:text-red-500 transition-colors"
            aria-label="Delete task"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(TaskCard);
