import React from 'react';
import { BarChart3, Trophy, Activity } from 'lucide-react';
import { Experiment } from '../Interfaces/Experiment';

interface StatsCardsProps {
  experiments: Experiment[];
  bestExperiment: Experiment | null;
}

export const StatsCards: React.FC<StatsCardsProps> = ({
  experiments,
  bestExperiment,
}) => {
  const totalCount = experiments.length;

  const averageScore =
    totalCount > 0
      ? experiments.reduce((acc, exp) => acc + exp.score, 0) / totalCount
      : 0;

  const uniqueTaskCount = new Set(experiments.map((e) => e.taskType)).size;
  const uniqueDatasetCount = new Set(
    experiments.map((e) => e.dataset.trim().toLowerCase())
  ).size;

  return (
    <section
      aria-label="Özet İstatistikler"
      className="grid grid-cols-1 gap-4 md:grid-cols-3"
    >
      {/* Card 1: Total Experiments */}
      <div className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5 backdrop-blur-md transition hover:border-slate-700/80">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Toplam Deney Sayısı
            </p>
            <p className="mt-2 font-mono text-3xl font-bold text-white">
              {totalCount}
            </p>
            <p className="mt-1.5 text-xs text-slate-400">
              {uniqueTaskCount} görev türü &middot; {uniqueDatasetCount} veri seti
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-400">
            <BarChart3 className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Card 2: Best Scoring Model */}
      <div className="group relative overflow-hidden rounded-2xl border border-amber-500/25 bg-slate-900/70 p-5 backdrop-blur-md transition hover:border-amber-500/40">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-amber-300/90">
              En Yüksek Skorlu Model
            </p>
            {bestExperiment ? (
              <>
                <p
                  className="mt-2 truncate text-2xl font-bold text-white"
                  title={bestExperiment.modelName}
                >
                  {bestExperiment.modelName}
                </p>
                <div className="mt-1.5 flex items-center gap-2 text-xs">
                  <span className="font-mono font-semibold text-amber-300">
                    %{bestExperiment.score.toFixed(1)}
                  </span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
                    {bestExperiment.metricType}
                  </span>
                  <span className="truncate text-slate-400">
                    &middot; {bestExperiment.dataset}
                  </span>
                </div>
              </>
            ) : (
              <>
                <p className="mt-2 font-mono text-2xl font-bold text-slate-500">
                  —
                </p>
                <p className="mt-1.5 text-xs text-slate-500">
                  Henüz deney eklenmedi
                </p>
              </>
            )}
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/25 bg-amber-500/10 text-amber-400">
            <Trophy className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* Card 3: Average Score */}
      <div className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5 backdrop-blur-md transition hover:border-slate-700/80">
        <div className="flex items-start justify-between">
          <div className="w-full pr-3">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Ortalama Başarı Skoru
            </p>
            <p className="mt-2 font-mono text-3xl font-bold text-white">
              {totalCount > 0 ? `%${averageScore.toFixed(1)}` : '—'}
            </p>
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-500"
                style={{ width: `${Math.min(100, Math.max(0, averageScore))}%` }}
              />
            </div>
          </div>
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
            <Activity className="h-5 w-5" />
          </div>
        </div>
      </div>
    </section>
  );
};
