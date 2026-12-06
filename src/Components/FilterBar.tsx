import React from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  SortOption,
  TASK_TYPES,
  TaskType,
} from '../Interfaces/Experiment';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedTask: TaskType | 'Tümü';
  onTaskChange: (task: TaskType | 'Tümü') => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  filteredCount: number;
  totalCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedTask,
  onTaskChange,
  sortBy,
  onSortChange,
  filteredCount,
  totalCount,
}) => {
  const filterOptions: Array<TaskType | 'Tümü'> = ['Tümü', ...TASK_TYPES];

  return (
    <section
      aria-label="Arama ve Filtreleme"
      className="flex flex-col gap-3 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 backdrop-blur-md"
    >
      {/* Top row: Search + Sort */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Model adı veya veri setine göre ara (örn. YOLOv8n, ESC-10)..."
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 py-2.5 pr-9 pl-10 text-sm text-slate-100 placeholder-slate-500 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Aramayı temizle"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Sırala:</span>
          </div>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Deneyleri sırala"
            className="rounded-xl border border-slate-700/80 bg-slate-950/80 px-3 py-2.5 text-xs font-medium text-slate-200 transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
          >
            <option value="score-desc">Skor: Yüksekten Düşüğe</option>
            <option value="score-asc">Skor: Düşükten Yükseğe</option>
            <option value="date-desc">Tarih: En Yeni</option>
            <option value="date-asc">Tarih: En Eski</option>
          </select>
        </div>
      </div>

      {/* Bottom row: Task Type Pills + Result Counter */}
      <div className="flex flex-col gap-2.5 border-t border-slate-800/80 pt-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {filterOptions.map((task) => {
            const isActive = selectedTask === task;
            return (
              <button
                key={task}
                type="button"
                onClick={() => onTaskChange(task)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30'
                    : 'bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {task}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-slate-400">
          <span className="font-semibold text-slate-200">{filteredCount}</span>
          {' / '}
          {totalCount} deney gösteriliyor
        </p>
      </div>
    </section>
  );
};
