import React from 'react';
import {
  Crown,
  Database,
  Layers,
  Clock,
  Calendar,
  Pencil,
  Trash2,
  FileText,
} from 'lucide-react';
import { Experiment, TaskType } from '../Interfaces/Experiment';

interface ExperimentCardProps {
  experiment: Experiment;
  isBest: boolean;
  onEdit: (experiment: Experiment) => void;
  onDelete: (experiment: Experiment) => void;
}

const TASK_BADGE_STYLES: Record<TaskType, string> = {
  'Görüntü İşleme':
    'border-violet-500/30 bg-violet-500/10 text-violet-300',
  'Ses Sınıflandırma':
    'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
  NLP: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  Tabular: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
};

function getScoreTheme(score: number): {
  barClass: string;
  textClass: string;
} {
  if (score >= 85) {
    return {
      barClass: 'from-emerald-500 to-teal-400',
      textClass: 'text-emerald-400',
    };
  }
  if (score >= 70) {
    return {
      barClass: 'from-indigo-500 to-sky-400',
      textClass: 'text-sky-400',
    };
  }
  if (score >= 55) {
    return {
      barClass: 'from-amber-500 to-yellow-400',
      textClass: 'text-amber-400',
    };
  }
  return {
    barClass: 'from-rose-500 to-orange-400',
    textClass: 'text-rose-400',
  };
}

function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} dk`;
  }
  const hrs = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  return mins > 0 ? `${hrs} sa ${mins} dk` : `${hrs} sa`;
}

function formatDate(isoString: string): string {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export const ExperimentCard: React.FC<ExperimentCardProps> = ({
  experiment,
  isBest,
  onEdit,
  onDelete,
}) => {
  const { barClass, textClass } = getScoreTheme(experiment.score);
  const clampedScore = Math.min(100, Math.max(0, experiment.score));

  return (
    <article
      className={`group relative flex flex-col justify-between rounded-2xl border bg-slate-900/70 p-5 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 ${
        isBest
          ? 'border-amber-500/45 shadow-lg shadow-amber-500/10 hover:border-amber-400/60'
          : 'border-slate-800/80 hover:border-slate-700'
      }`}
    >
      <div>
        {/* Top Badges Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${TASK_BADGE_STYLES[experiment.taskType]}`}
          >
            {experiment.taskType}
          </span>

          {isBest && (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300 shadow-sm shadow-amber-500/10">
              <Crown className="h-3 w-3 text-amber-400" />
              En İyi Model
            </span>
          )}
        </div>

        {/* Model Name & Dataset */}
        <div className="mt-3.5">
          <h3 className="text-lg font-bold tracking-tight text-white">
            {experiment.modelName}
          </h3>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
            <Database className="h-3.5 w-3.5 shrink-0 text-slate-500" />
            <span className="truncate font-medium text-slate-300">
              {experiment.dataset}
            </span>
          </div>
        </div>

        {/* Score & Progress Bar */}
        <div className="mt-4 rounded-xl border border-slate-800/80 bg-slate-950/60 p-3.5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-medium text-slate-400">
              {experiment.metricType}
            </span>
            <span className={`font-mono text-xl font-bold ${textClass}`}>
              %{experiment.score.toFixed(1)}
            </span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${barClass} transition-all duration-500`}
              style={{ width: `${clampedScore}%` }}
            />
          </div>
        </div>

        {/* Metrics Grid: Epochs, Duration, Date */}
        <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
          <div className="rounded-lg border border-slate-800/70 bg-slate-950/40 px-2.5 py-2">
            <div className="flex items-center gap-1 text-[11px] text-slate-500">
              <Layers className="h-3 w-3" />
              <span>Epoch</span>
            </div>
            <p className="mt-0.5 font-mono font-semibold text-slate-200">
              {experiment.epochs}
            </p>
          </div>

          <div className="rounded-lg border border-slate-800/70 bg-slate-950/40 px-2.5 py-2">
            <div className="flex items-center gap-1 text-[11px] text-slate-500">
              <Clock className="h-3 w-3" />
              <span>Süre</span>
            </div>
            <p className="mt-0.5 font-mono font-semibold text-slate-200">
              {formatDuration(experiment.trainingTimeMinutes)}
            </p>
          </div>

          <div className="rounded-lg border border-slate-800/70 bg-slate-950/40 px-2.5 py-2">
            <div className="flex items-center gap-1 text-[11px] text-slate-500">
              <Calendar className="h-3 w-3" />
              <span>Tarih</span>
            </div>
            <p className="mt-0.5 truncate font-mono text-[11px] font-semibold text-slate-200">
              {formatDate(experiment.createdAt)}
            </p>
          </div>
        </div>

        {/* Notes */}
        {experiment.notes && (
          <div className="mt-3.5 flex items-start gap-2 rounded-lg border border-slate-800/60 bg-slate-950/30 p-2.5 text-xs leading-relaxed text-slate-400">
            <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
            <p className="line-clamp-3">{experiment.notes}</p>
          </div>
        )}
      </div>

      {/* Footer Action Buttons */}
      <div className="mt-4 flex items-center justify-end gap-2 border-t border-slate-800/80 pt-3.5">
        <button
          type="button"
          onClick={() => onEdit(experiment)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-indigo-500/50 hover:bg-indigo-500/15 hover:text-indigo-200"
        >
          <Pencil className="h-3.5 w-3.5" />
          <span>Düzenle</span>
        </button>

        <button
          type="button"
          onClick={() => onDelete(experiment)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-rose-500/50 hover:bg-rose-500/15 hover:text-rose-300"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>Sil</span>
        </button>
      </div>
    </article>
  );
};
