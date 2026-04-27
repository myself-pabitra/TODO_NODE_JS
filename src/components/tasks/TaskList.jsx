import React from 'react';
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors,
} from '@dnd-kit/core';
import {
  SortableContext, verticalListSortingStrategy, sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import useTaskStore from '../../store/taskStore';
import TaskCard from './TaskCard';
import { ClipboardList } from 'lucide-react';

export default function TaskList({ onEditTask }) {
  const getFilteredTasks = useTaskStore((s) => s.getFilteredTasks);
  const reorderTasks = useTaskStore((s) => s.reorderTasks);
  const sortBy = useTaskStore((s) => s.sortBy);
  const filteredTasks = getFilteredTasks();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      reorderTasks(active.id, over.id);
    }
  };

  if (filteredTasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
        <div className="w-20 h-20 rounded-2xl bg-slate-100 dark:bg-gray-800 flex items-center justify-center mb-4">
          <ClipboardList className="w-10 h-10 text-slate-400 dark:text-gray-600" />
        </div>
        <h3 className="text-lg font-semibold text-slate-700 dark:text-gray-300 mb-1">No tasks found</h3>
        <p className="text-sm text-slate-500 dark:text-gray-500 max-w-xs">
          Create your first task to get started, or adjust your filters.
        </p>
      </div>
    );
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={filteredTasks.map((t) => t.id)} strategy={verticalListSortingStrategy} disabled={sortBy !== 'order'}>
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={onEditTask} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}
