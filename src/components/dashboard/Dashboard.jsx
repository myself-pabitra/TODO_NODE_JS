import React from 'react';
import { ListChecks, Clock, AlertTriangle, CheckCircle2, Loader2, BarChart3 } from 'lucide-react';
import useTaskStore from '../../store/taskStore';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const COLORS = ['#6175f1', '#f59e0b', '#10b981', '#ef4444'];

export default function Dashboard() {
  const stats = useTaskStore((s) => s.stats);

  const cards = [
    { label: 'Total Tasks', value: stats.total, icon: ListChecks, color: 'from-primary-500 to-primary-600', textColor: 'text-primary-600 dark:text-primary-400', bg: 'bg-primary-50 dark:bg-primary-950/30' },
    { label: 'In Progress', value: stats.in_progress, icon: Loader2, color: 'from-amber-500 to-amber-600', textColor: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950/30' },
    { label: 'Completed', value: stats.completed, icon: CheckCircle2, color: 'from-emerald-500 to-emerald-600', textColor: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/30' },
    { label: 'Overdue', value: stats.overdue, icon: AlertTriangle, color: 'from-red-500 to-red-600', textColor: 'text-red-600 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-950/30' },
  ];

  const chartData = [
    { name: 'Pending',     value: stats.pending || 0 },
    { name: 'In Progress', value: stats.in_progress || 0 },
    { name: 'Completed',   value: stats.completed || 0 },
    { name: 'Overdue',     value: stats.overdue || 0 },
  ].filter((d) => d.value > 0);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="card p-5 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
                  <Icon size={20} className={card.textColor} />
                </div>
              </div>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{card.value}</p>
              <p className="text-sm text-slate-500 dark:text-gray-400 mt-0.5">{card.label}</p>
            </div>
          );
        })}
      </div>

      {/* Chart */}
      {stats.total > 0 && (
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 size={18} className="text-slate-500 dark:text-gray-400" />
            <h3 className="font-semibold text-slate-900 dark:text-white">Task Distribution</h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} cx="50%" cy="50%" innerRadius={60} outerRadius={95} paddingAngle={4} dataKey="value" strokeWidth={0}>
                  {chartData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}
