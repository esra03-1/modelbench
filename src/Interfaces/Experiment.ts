export type TaskType =
  | 'Görüntü İşleme'
  | 'Ses Sınıflandırma'
  | 'NLP'
  | 'Tabular';

export type MetricType = 'Accuracy' | 'F1-Score' | 'mAP50' | 'ROC-AUC';

export type SortOption =
  | 'score-desc'
  | 'score-asc'
  | 'date-desc'
  | 'date-asc';

export interface Experiment {
  id: string;
  modelName: string;
  taskType: TaskType;
  dataset: string;
  metricType: MetricType;
  score: number;
  epochs: number;
  trainingTimeMinutes: number;
  notes: string;
  createdAt: string;
}

export type ExperimentFormData = Omit<Experiment, 'id' | 'createdAt'>;

export const TASK_TYPES: TaskType[] = [
  'Görüntü İşleme',
  'Ses Sınıflandırma',
  'NLP',
  'Tabular',
];

export const METRIC_TYPES: MetricType[] = [
  'Accuracy',
  'F1-Score',
  'mAP50',
  'ROC-AUC',
];
