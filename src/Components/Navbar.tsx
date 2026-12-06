import React from 'react';
import {
  FlaskConical,
  Plus,
  Download,
  RotateCcw,
} from 'lucide-react';

interface NavbarProps {
  onAddClick: () => void;
  onResetSeed: () => void;
  onExportJson: () => void;
  totalExperiments: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onAddClick,
  onResetSeed,
  onExportJson,
  totalExperiments,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-500 shadow-lg shadow-indigo-500/20">
            <FlaskConical className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-white">
                ModelBench
              </h1>
              <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
                ML Tracker
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Makine Öğrenmesi Model &amp; Deney Karşılaştırma Panosu
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onExportJson}
            disabled={totalExperiments === 0}
            title="Tüm deneyleri JSON dosyası olarak indir"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5 text-cyan-400" />
            <span>Export JSON</span>
          </button>

          <button
            type="button"
            onClick={onResetSeed}
            title="Varsayılan 4 örnek deneyi geri yükle"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-amber-500/40 hover:bg-slate-800 hover:text-amber-200"
          >
            <RotateCcw className="h-3.5 w-3.5 text-amber-400" />
            <span>Örnek Verileri Sıfırla</span>
          </button>

          <button
            type="button"
            onClick={onAddClick}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-600/25 transition hover:bg-indigo-500 active:scale-[0.98]"
          >
            <Plus className="h-4 w-4" />
            <span>Yeni Deney Ekle</span>
          </button>
        </div>
      </div>
    </header>
  );
};
