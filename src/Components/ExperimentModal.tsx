import React, { useEffect, useState } from 'react';
import { X, Save, PlusCircle, AlertCircle } from 'lucide-react';
import {
  Experiment,
  ExperimentFormData,
  METRIC_TYPES,
  MetricType,
  TASK_TYPES,
  TaskType,
} from '../Interfaces/Experiment';

interface ExperimentModalProps {
  isOpen: boolean;
  editingExperiment: Experiment | null;
  onClose: () => void;
  onSave: (data: ExperimentFormData) => void;
}

interface FormState {
  modelName: string;
  taskType: TaskType;
  dataset: string;
  metricType: MetricType;
  score: string;
  epochs: string;
  trainingTimeMinutes: string;
  notes: string;
}

interface FormErrors {
  modelName?: string;
  dataset?: string;
  score?: string;
  epochs?: string;
  trainingTimeMinutes?: string;
  notes?: string;
}

const INITIAL_FORM_STATE: FormState = {
  modelName: '',
  taskType: 'Görüntü İşleme',
  dataset: '',
  metricType: 'Accuracy',
  score: '',
  epochs: '10',
  trainingTimeMinutes: '15',
  notes: '',
};

export const ExperimentModal: React.FC<ExperimentModalProps> = ({
  isOpen,
  editingExperiment,
  onClose,
  onSave,
}) => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (!isOpen) return;

    if (editingExperiment) {
      setForm({
        modelName: editingExperiment.modelName,
        taskType: editingExperiment.taskType,
        dataset: editingExperiment.dataset,
        metricType: editingExperiment.metricType,
        score: String(editingExperiment.score),
        epochs: String(editingExperiment.epochs),
        trainingTimeMinutes: String(editingExperiment.trainingTimeMinutes),
        notes: editingExperiment.notes,
      });
    } else {
      setForm(INITIAL_FORM_STATE);
    }
    setErrors({});
  }, [isOpen, editingExperiment]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!form.modelName.trim()) {
      nextErrors.modelName = 'Model adı zorunludur.';
    } else if (form.modelName.trim().length < 2) {
      nextErrors.modelName = 'Model adı en az 2 karakter olmalıdır.';
    }

    if (!form.dataset.trim()) {
      nextErrors.dataset = 'Veri seti adı zorunludur.';
    } else if (form.dataset.trim().length < 2) {
      nextErrors.dataset = 'Veri seti adı en az 2 karakter olmalıdır.';
    }

    const scoreNum = Number(form.score);
    if (form.score.trim() === '' || Number.isNaN(scoreNum)) {
      nextErrors.score = 'Geçerli bir skor giriniz.';
    } else if (scoreNum < 0 || scoreNum > 100) {
      nextErrors.score = 'Skor 0 ile 100 arasında olmalıdır.';
    }

    const epochsNum = Number(form.epochs);
    if (
      form.epochs.trim() === '' ||
      Number.isNaN(epochsNum) ||
      !Number.isInteger(epochsNum) ||
      epochsNum < 1
    ) {
      nextErrors.epochs = 'Epoch sayısı en az 1 olan tam sayı olmalıdır.';
    }

    const timeNum = Number(form.trainingTimeMinutes);
    if (
      form.trainingTimeMinutes.trim() === '' ||
      Number.isNaN(timeNum) ||
      timeNum <= 0
    ) {
      nextErrors.trainingTimeMinutes =
        'Eğitim süresi 0’dan büyük bir sayı olmalıdır.';
    }

    if (form.notes.length > 500) {
      nextErrors.notes = 'Notlar en fazla 500 karakter olabilir.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      modelName: form.modelName.trim(),
      taskType: form.taskType,
      dataset: form.dataset.trim(),
      metricType: form.metricType,
      score: Math.round(Number(form.score) * 100) / 100,
      epochs: Number(form.epochs),
      trainingTimeMinutes: Math.round(Number(form.trainingTimeMinutes) * 10) / 10,
      notes: form.notes.trim(),
    });
  };

  const isEditing = Boolean(editingExperiment);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="experiment-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/60">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div>
            <h2
              id="experiment-modal-title"
              className="text-lg font-bold text-white"
            >
              {isEditing ? 'Deneyi Düzenle' : 'Yeni ML Deneyi Ekle'}
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              {isEditing
                ? 'Model parametrelerini ve değerlendirme metriklerini güncelleyin.'
                : 'Yeni bir model koşusu kaydedip diğer deneylerle karşılaştırın.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Modalı kapat"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
          {/* Model Name & Dataset */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="modelName"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Model Adı <span className="text-rose-400">*</span>
              </label>
              <input
                id="modelName"
                type="text"
                value={form.modelName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, modelName: e.target.value }))
                }
                placeholder="örn. ResNet-50, YOLOv8n"
                className={`w-full rounded-xl border bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:ring-2 focus:outline-none ${
                  errors.modelName
                    ? 'border-rose-500/80 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-700/80 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {errors.modelName && (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.modelName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="dataset"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Veri Seti <span className="text-rose-400">*</span>
              </label>
              <input
                id="dataset"
                type="text"
                value={form.dataset}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, dataset: e.target.value }))
                }
                placeholder="örn. CIFAR-10, ESC-10"
                className={`w-full rounded-xl border bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:ring-2 focus:outline-none ${
                  errors.dataset
                    ? 'border-rose-500/80 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-700/80 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {errors.dataset && (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.dataset}
                </p>
              )}
            </div>
          </div>

          {/* Task Type & Metric Type */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="taskType"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Görev Türü
              </label>
              <select
                id="taskType"
                value={form.taskType}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    taskType: e.target.value as TaskType,
                  }))
                }
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              >
                {TASK_TYPES.map((task) => (
                  <option key={task} value={task}>
                    {task}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="metricType"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Değerlendirme Metriği
              </label>
              <select
                id="metricType"
                value={form.metricType}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    metricType: e.target.value as MetricType,
                  }))
                }
                className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              >
                {METRIC_TYPES.map((metric) => (
                  <option key={metric} value={metric}>
                    {metric}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Score, Epochs, Training Time */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="score"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Skor (0–100) <span className="text-rose-400">*</span>
              </label>
              <input
                id="score"
                type="number"
                step="0.1"
                min="0"
                max="100"
                value={form.score}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, score: e.target.value }))
                }
                placeholder="85.4"
                className={`w-full rounded-xl border bg-slate-950/80 px-3.5 py-2.5 font-mono text-sm text-white placeholder-slate-500 transition focus:ring-2 focus:outline-none ${
                  errors.score
                    ? 'border-rose-500/80 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-700/80 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {errors.score && (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.score}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="epochs"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Epoch Sayısı <span className="text-rose-400">*</span>
              </label>
              <input
                id="epochs"
                type="number"
                min="1"
                step="1"
                value={form.epochs}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, epochs: e.target.value }))
                }
                placeholder="50"
                className={`w-full rounded-xl border bg-slate-950/80 px-3.5 py-2.5 font-mono text-sm text-white placeholder-slate-500 transition focus:ring-2 focus:outline-none ${
                  errors.epochs
                    ? 'border-rose-500/80 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-700/80 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {errors.epochs && (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.epochs}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="trainingTimeMinutes"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Eğitim Süresi (dk) <span className="text-rose-400">*</span>
              </label>
              <input
                id="trainingTimeMinutes"
                type="number"
                min="0.1"
                step="0.5"
                value={form.trainingTimeMinutes}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    trainingTimeMinutes: e.target.value,
                  }))
                }
                placeholder="30"
                className={`w-full rounded-xl border bg-slate-950/80 px-3.5 py-2.5 font-mono text-sm text-white placeholder-slate-500 transition focus:ring-2 focus:outline-none ${
                  errors.trainingTimeMinutes
                    ? 'border-rose-500/80 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-700/80 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {errors.trainingTimeMinutes && (
                <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{errors.trainingTimeMinutes}</span>
                </p>
              )}
            </div>
          </div>

          {/* Notes */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="notes"
                className="block text-xs font-medium text-slate-300"
              >
                Deney Notları &amp; Hiperparametreler
              </label>
              <span className="font-mono text-[11px] text-slate-500">
                {form.notes.length}/500
              </span>
            </div>
            <textarea
              id="notes"
              rows={3}
              value={form.notes}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, notes: e.target.value }))
              }
              placeholder="Öğrenme oranı, veri artırma stratejisi, gözlemler..."
              className={`w-full resize-none rounded-xl border bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:ring-2 focus:outline-none ${
                errors.notes
                  ? 'border-rose-500/80 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-slate-700/80 focus:border-indigo-500 focus:ring-indigo-500/20'
              }`}
            />
            {errors.notes && (
              <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.notes}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 border-t border-slate-800 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2 text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              İptal
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-600/25 transition hover:bg-indigo-500 active:scale-[0.98]"
            >
              {isEditing ? (
                <>
                  <Save className="h-3.5 w-3.5" />
                  <span>Değişiklikleri Kaydet</span>
                </>
              ) : (
                <>
                  <PlusCircle className="h-3.5 w-3.5" />
                  <span>Deneyi Kaydet</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
