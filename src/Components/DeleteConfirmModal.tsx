import React, { useEffect } from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';
import { Experiment } from '../Interfaces/Experiment';

interface DeleteConfirmModalProps {
  experiment: Experiment | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  experiment,
  onCancel,
  onConfirm,
}) => {
  useEffect(() => {
    if (!experiment) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [experiment, onCancel]);

  if (!experiment) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl shadow-black/60">
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h2
              id="delete-modal-title"
              className="text-base font-bold text-white"
            >
              Deneyi Silmek İstediğinize Emin Misiniz?
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              <span className="font-semibold text-slate-200">
                {experiment.modelName}
              </span>{' '}
              ({experiment.dataset}) deney kaydı kalıcı olarak silinecektir. Bu
              işlem geri alınamaz.
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Kapat"
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2 text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            Vazgeç
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-rose-600/25 transition hover:bg-rose-500 active:scale-[0.98]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Evet, Sil</span>
          </button>
        </div>
      </div>
    </div>
  );
};
