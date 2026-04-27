import React from 'react';
import { Search, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import useTaskStore from '../../store/taskStore';

export default function TaskFilters() {
  const { searchQuery, setSearchQuery, filterStatus, setFilterStatus, filterPriority, setFilterPriority, filterDeadline, setFilterDeadline, sortBy, setSortBy } = useTaskStore();

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-gray-500" size={18} />
        <input
          id="search-tasks"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search tasks..."
          className="input pl-11"
        />
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 items-center">
        <SlidersHorizontal size={15} className="text-slate-500 dark:text-gray-500" />

        {/* Status */}
        <select id="filter-status" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
          className="text-sm px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-gray-800 border border-slate-200 dark:border-gray-700 text-slate-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        {/* Priority */}
        <select id="filter-priority" value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}
          className="text-sm px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-gray-800 border border-slate-200 dark:border-gray-700 text-slate-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option value="all">All Priority</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        {/* Deadline */}
        <select id="filter-deadline" value={filterDeadline} onChange={(e) => setFilterDeadline(e.target.value)}
          className="text-sm px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-gray-800 border border-slate-200 dark:border-gray-700 text-slate-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
          <option value="all">All Deadlines</option>
          <option value="today">Due Today</option>
          <option value="week">This Week</option>
          <option value="overdue">Overdue</option>
        </select>

        <div className="h-5 w-px bg-slate-200 dark:bg-gray-700 mx-1" />

        {/* Sort */}
        <div className="flex items-center gap-1">
          <ArrowUpDown size={14} className="text-slate-500 dark:text-gray-500" />
          <select id="sort-tasks" value={sortBy} onChange={(e) => setSortBy(e.target.value)}
            className="text-sm px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-gray-800 border border-slate-200 dark:border-gray-700 text-slate-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500">
            <option value="order">Manual Order</option>
            <option value="date">Date Created</option>
            <option value="priority">Priority</option>
            <option value="status">Status</option>
            <option value="deadline">Deadline</option>
          </select>
        </div>
      </div>
    </div>
  );
}
