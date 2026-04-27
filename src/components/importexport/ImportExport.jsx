import React, { useRef, useState } from 'react';
import { Download, Upload, FileJson, FileSpreadsheet, Database, X, Check } from 'lucide-react';
import useTaskStore from '../../store/taskStore';
import { exportJSON, exportCSV, exportSQLiteDB, importJSON, importSQLiteDB as importSQLiteFile, mergeImportedTasks } from '../../utils/exportUtils';
import { importDBFile } from '../../db/database';

export default function ImportExport({ onClose }) {
  const tasks = useTaskStore((s) => s.tasks);
  const reloadTasks = useTaskStore((s) => s.reloadTasks);
  const [importStatus, setImportStatus] = useState(null);
  const fileRef = useRef(null);
  const [importType, setImportType] = useState('json');

  const handleExportJSON = () => { exportJSON(tasks); };
  const handleExportCSV = () => { exportCSV(tasks); };
  const handleExportDB = () => { exportSQLiteDB(); };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setImportStatus('loading');
      if (importType === 'json') {
        const imported = await importJSON(file);
        mergeImportedTasks(imported);
        reloadTasks();
        setImportStatus(`Imported ${imported.length} tasks`);
      } else {
        const buf = await importSQLiteFile(file);
        await importDBFile(buf);
        reloadTasks();
        setImportStatus('Database imported successfully');
      }
    } catch (err) {
      setImportStatus(`Error: ${err.message}`);
    }
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Export */}
      <div>
        <h3 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <Download size={16} /> Export Tasks
        </h3>
        <div className="grid grid-cols-3 gap-3">
          <button onClick={handleExportJSON} className="btn-secondary flex-col py-4 gap-2">
            <FileJson size={24} className="text-primary-500" />
            <span className="text-xs">JSON</span>
          </button>
          <button onClick={handleExportCSV} className="btn-secondary flex-col py-4 gap-2">
            <FileSpreadsheet size={24} className="text-emerald-500" />
            <span className="text-xs">CSV</span>
          </button>
          <button onClick={handleExportDB} className="btn-secondary flex-col py-4 gap-2">
            <Database size={24} className="text-amber-500" />
            <span className="text-xs">SQLite DB</span>
          </button>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-gray-800" />

      {/* Import */}
      <div>
        <h3 className="font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <Upload size={16} /> Import Tasks
        </h3>
        <div className="space-y-3">
          <div className="flex gap-2">
            <button onClick={() => setImportType('json')}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${importType === 'json' ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 ring-2 ring-primary-500' : 'bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-400'}`}>
              JSON File
            </button>
            <button onClick={() => setImportType('sqlite')}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${importType === 'sqlite' ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 ring-2 ring-primary-500' : 'bg-slate-100 dark:bg-gray-800 text-slate-600 dark:text-gray-400'}`}>
              SQLite DB
            </button>
          </div>
          <label className="block cursor-pointer">
            <div className="border-2 border-dashed border-slate-300 dark:border-gray-700 rounded-xl p-6 text-center hover:border-primary-400 transition-colors">
              <Upload size={24} className="mx-auto text-slate-400 dark:text-gray-500 mb-2" />
              <p className="text-sm text-slate-600 dark:text-gray-400">
                Click to select {importType === 'json' ? '.json' : '.sqlite / .db'} file
              </p>
            </div>
            <input ref={fileRef} type="file" accept={importType === 'json' ? '.json' : '.sqlite,.db'} onChange={handleImport} className="hidden" />
          </label>
          {importStatus && importStatus !== 'loading' && (
            <div className={`flex items-center gap-2 text-sm rounded-xl px-4 py-2 ${importStatus.startsWith('Error') ? 'bg-red-50 dark:bg-red-950/30 text-red-600' : 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600'}`}>
              {importStatus.startsWith('Error') ? <X size={14} /> : <Check size={14} />}
              {importStatus}
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button onClick={onClose} className="btn-secondary">Close</button>
      </div>
    </div>
  );
}
