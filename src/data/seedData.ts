import { Experiment } from '../Interfaces/Experiment';

export const SEED_EXPERIMENTS: Experiment[] = [
  {
    id: 'exp-seed-1',
    modelName: 'DistilBERT',
    taskType: 'NLP',
    dataset: 'TR-Sentiment-50K',
    metricType: 'F1-Score',
    score: 89.2,
    epochs: 5,
    trainingTimeMinutes: 34,
    notes:
      'AdamW (lr=2e-5) ve linear warmup ile fine-tune edildi. Dengesiz sınıf dağılımında yüksek F1 başarımı sağladı.',
    createdAt: '2026-12-05T14:20:00.000Z',
  },
  {
    id: 'exp-seed-2',
    modelName: 'Random Forest',
    taskType: 'Ses Sınıflandırma',
    dataset: 'ESC-10',
    metricType: 'Accuracy',
    score: 82.5,
    epochs: 15,
    trainingTimeMinutes: 6,
    notes:
      'MFCC + Spectral Centroid öznitelikleri çıkarıldı. n_estimators=300, max_depth=18 ile 5-fold cross-validation uygulandı.',
    createdAt: '2026-12-04T11:05:00.000Z',
  },
  {
    id: 'exp-seed-3',
    modelName: 'YOLOv8n',
    taskType: 'Görüntü İşleme',
    dataset: 'Custom Food Tray',
    metricType: 'mAP50',
    score: 76.5,
    epochs: 100,
    trainingTimeMinutes: 48,
    notes:
      '640x640 giriş çözünürlüğü, Mosaic augmentation açık. Küçük porsiyon sınıflarında hafif recall düşüşü gözlendi.',
    createdAt: '2026-12-03T16:40:00.000Z',
  },
  {
    id: 'exp-seed-4',
    modelName: 'Decision Tree',
    taskType: 'Tabular',
    dataset: 'UCI Credit Risk',
    metricType: 'Accuracy',
    score: 65.0,
    epochs: 10,
    trainingTimeMinutes: 2,
    notes:
      'Baseline model olarak eğitildi. Gini kriteri ve max_depth=8 kullanıldı; ensemble yöntemlere kıyasla overfitting eğilimi yüksek.',
    createdAt: '2026-12-01T09:15:00.000Z',
  },
];
