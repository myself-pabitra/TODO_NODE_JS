import React from 'react';
import { CheckSquare, LayoutDashboard, ListTodo, ArrowRightLeft } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle';

export default function Header({ view, setView, onImportExport }) {
  const navItems = [
    { id: 'tasks', label: 'Tasks', icon: ListTodo },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-slate-200 dark:border-gray-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-lg shadow-primary-500/20">
              <CheckSquare size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">TaskVault</h1>
              <p className="text-[10px] text-slate-500 dark:text-gray-500 -mt-0.5 font-medium">SQLite Powered</p>
            </div>
          </div>

          {/* Nav */}
          <nav className="hidden sm:flex items-center gap-1 bg-slate-100 dark:bg-gray-800/60 rounded-xl p-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                    ${active
                      ? 'bg-white dark:bg-gray-700 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-500 dark:text-gray-400 hover:text-slate-700 dark:hover:text-gray-300'
                    }`}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <button onClick={onImportExport} className="btn-ghost text-sm" aria-label="Import/Export">
              <ArrowRightLeft size={16} />
              <span className="hidden sm:inline">Import/Export</span>
            </button>
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile Nav */}
        <div className="flex sm:hidden gap-1 pb-3 -mt-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium transition-all
                  ${active ? 'bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400' : 'text-slate-500 dark:text-gray-400'}`}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
