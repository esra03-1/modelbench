import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, FlaskConical, Plus, SearchX } from 'lucide-react';
import {
  Experiment,
  ExperimentFormData,
  SortOption,
  TaskType,
} from '../Interfaces/Experiment';
import { SEED_EXPERIMENTS } from '../data/seedData';
import { Navbar } from '../Components/Navbar';
import { StatsCards } from '../Components/StatsCards';
import { FilterBar } from '../Components/FilterBar';
import { ExperimentCard } from '../Components/ExperimentCard';
import { ExperimentModal } from '../Components/ExperimentModal';
import { DeleteConfirmModal } from '../Components/DeleteConfirmModal';

const STORAGE_KEY = 'modelbench_experiments_v1';

function loadInitialExperiments(): Experiment[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return SEED_EXPERIMENTS;
    }
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as Experiment[];
    }
    return SEED_EXPERIMENTS;
  } catch {
    return SEED_EXPERIMENTS;
  }
}

export const Dashboard: React.FC = () => {
  const [experiments, setExperiments] = useState<Experiment[]>(
    loadInitialExperiments
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTask, setSelectedTask] = useState<TaskType | 'Tümü'>('Tümü');
  const [sortBy, setSortBy] = useState<SortOption>('score-desc');

  // Modals state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingExperiment, setEditingExperiment] = useState<Experiment | null>(
    null
  );
  const [deletingExperiment, setDeletingExperiment] =
    useState<Experiment | null>(null);

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist to LocalStorage on every change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(experiments));
    } catch {
      // Ignore storage quota errors
    }
  }, [experiments]);

  // Auto-hide toast
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  // Best experiment overall (highest score)
  const bestExperiment = useMemo<Experiment | null>(() => {
    if (experiments.length === 0) return null;
    return experiments.reduce((best, current) => {
      if (current.score > best.score) return current;
      if (
        current.score === best.score &&
        new Date(current.createdAt).getTime() >
          new Date(best.createdAt).getTime()
      ) {
        return current;
      }
      return best;
    }, experiments[0]);
  }, [experiments]);

  // Filtered and sorted list
  const filteredExperiments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return experiments
      .filter((exp) => {
        const matchesTask =
          selectedTask === 'Tümü' || exp.taskType === selectedTask;
        const matchesQuery =
          !query ||
          exp.modelName.toLowerCase().includes(query) ||
          exp.dataset.toLowerCase().includes(query) ||
          exp.metricType.toLowerCase().includes(query);
        return matchesTask && matchesQuery;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'score-desc':
            return b.score - a.score;
          case 'score-asc':
            return a.score - b.score;
          case 'date-desc':
            return (
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
          case 'date-asc':
            return (
              new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
            );
          default:
            return 0;
        }
      });
  }, [experiments, searchQuery, selectedTask, sortBy]);

  // Handlers
  const handleOpenCreateModal = () => {
    setEditingExperiment(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (experiment: Experiment) => {
    setEditingExperiment(experiment);
    setIsFormModalOpen(true);
  };

  const handleCloseFormModal = () => {
    setIsFormModalOpen(false);
    setEditingExperiment(null);
  };

  const handleSaveExperiment = (formData: ExperimentFormData) => {
    if (editingExperiment) {
      setExperiments((prev) =>
        prev.map((exp) =>
          exp.id === editingExperiment.id ? { ...exp, ...formData } : exp
        )
      );
      showToast(`"${formData.modelName}" deneyi güncellendi.`);
    } else {
      const newExperiment: Experiment = {
        ...formData,
        id:
          typeof crypto !== 'undefined' && 'randomUUID' in crypto
            ? crypto.randomUUID()
            : `exp-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setExperiments((prev) => [newExperiment, ...prev]);
      showToast(`"${formData.modelName}" yeni deney olarak eklendi.`);
    }
    handleCloseFormModal();
  };

  const handleConfirmDelete = () => {
    if (!deletingExperiment) return;
    const deletedName = deletingExperiment.modelName;
    setExperiments((prev) =>
      prev.filter((exp) => exp.id !== deletingExperiment.id)
    );
    setDeletingExperiment(null);
    showToast(`"${deletedName}" deneyi silindi.`);
  };

  const handleResetSeed = () => {
    setExperiments(SEED_EXPERIMENTS);
    setSearchQuery('');
    setSelectedTask('Tümü');
    setSortBy('score-desc');
    showToast('Varsayılan 4 örnek deney geri yüklendi.');
  };

  const handleExportJson = () => {
    const payload = JSON.stringify(experiments, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const dateStamp = new Date().toISOString().slice(0, 10);

    const link = document.createElement('a');
    link.href = url;
    link.download = `modelbench-experiments-${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`${experiments.length} deney JSON olarak dışa aktarıldı.`);
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedTask !== 'Tümü';

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        onAddClick={handleOpenCreateModal}
        onResetSeed={handleResetSeed}
        onExportJson={handleExportJson}
        totalExperiments={experiments.length}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Summary Stats */}
        <StatsCards
          experiments={experiments}
          bestExperiment={bestExperiment}
        />

        {/* Search, Task Filter & Sort */}
        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedTask={selectedTask}
          onTaskChange={setSelectedTask}
          sortBy={sortBy}
          onSortChange={setSortBy}
          filteredCount={filteredExperiments.length}
          totalCount={experiments.length}
        />

        {/* Experiment Cards Grid or Empty States */}
        {experiments.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 px-6 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-indigo-400">
              <FlaskConical className="h-7 w-7" />
            </div>
            <h2 className="mt-4 text-base font-semibold text-white">
              Henüz kayıtlı deney bulunmuyor
            </h2>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              İlk makine öğrenmesi deneyinizi ekleyerek modelleri skor, epoch ve
              eğitim süresi açısından karşılaştırmaya başlayın.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={handleOpenCreateModal}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500"
              >
                <Plus className="h-4 w-4" />
                <span>Yeni Deney Ekle</span>
              </button>
              <button
                type="button"
                onClick={handleResetSeed}
                className="rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2 text-xs font-medium text-slate-200 transition hover:bg-slate-800"
              >
                Örnek Verileri Yükle
              </button>
            </div>
          </div>
        ) : filteredExperiments.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 px-6 py-16 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-800 bg-slate-900 text-slate-400">
              <SearchX className="h-7 w-7" />
            </div>
            <h2 className="mt-4 text-base font-semibold text-white">
              Filtreyle eşleşen deney bulunamadı
            </h2>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              Arama terimini değiştirmeyi veya görev türü filtresini temizlemeyi
              deneyin.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedTask('Tümü');
                }}
                className="mt-4 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2 text-xs font-medium text-slate-200 transition hover:bg-slate-800"
              >
                Filtreleri Temizle
              </button>
            )}
          </div>
        ) : (
          <section
            aria-label="Deney Listesi"
            className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
          >
            {filteredExperiments.map((experiment) => (
              <ExperimentCard
                key={experiment.id}
                experiment={experiment}
                isBest={bestExperiment?.id === experiment.id}
                onEdit={handleOpenEditModal}
                onDelete={setDeletingExperiment}
              />
            ))}
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-10 border-t border-slate-800/70 py-5 text-center text-xs text-slate-500">
        <p>
          ModelBench &middot; React, TypeScript &amp; Tailwind CSS ile
          geliştirildi &middot; Veriler tarayıcı LocalStorage alanında saklanır.
        </p>
      </footer>

      {/* Create / Edit Modal */}
      <ExperimentModal
        isOpen={isFormModalOpen}
        editingExperiment={editingExperiment}
        onClose={handleCloseFormModal}
        onSave={handleSaveExperiment}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        experiment={deletingExperiment}
        onCancel={() => setDeletingExperiment(null)}
        onConfirm={handleConfirmDelete}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-slate-900/95 px-4 py-3 text-xs font-medium text-emerald-200 shadow-xl shadow-black/40 backdrop-blur-md"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
