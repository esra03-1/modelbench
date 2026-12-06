# 🧪 ModelBench — ML Model & Deney Karşılaştırma Panosu

**ModelBench**, makine öğrenmesi ve derin öğrenme deneylerinizi tek bir modern panoda kaydetmenizi, metrik bazlı karşılaştırmanızı, filtrelemenizi ve JSON olarak dışa aktarmanızı sağlayan bir **ML Experiment Tracker** web uygulamasıdır.

> 🔗 **Canlı Demo:** [Netlify Canlı Bağlantısı Buraya Eklenecek](https://modelbench-demo.netlify.app)

---

## ✨ Özellikler

- **Tam CRUD Desteği:**
  - **Ekle (Create):** Form doğrulamalı (validation) modal üzerinden yeni deney kaydı oluşturma.
  - **Listele (Read):** Görev türü rozetleri, dinamik renkli skor ilerleme çubuğu (progress bar) ve en yüksek skorlu model için otomatik **"En İyi Model"** rozeti içeren modern kart görünümü.
  - **Güncelle (Update):** Mevcut verileri dolu gelen modal ile deney parametrelerini ve notlarını düzenleme.
  - **Sil (Delete):** Yanlışlıkla silmeleri önleyen onay penceresi ile kayıt silme.
- **Özet İstatistik Kartları:** Toplam deney sayısı, en yüksek skorlu model ve ortalama başarı skoru anlık olarak hesaplanır.
- **Anlık Arama, Filtreleme & Sıralama:** Model adı / veri setine göre canlı arama, görev türüne (`Görüntü İşleme`, `Ses Sınıflandırma`, `NLP`, `Tabular`) göre filtreleme ve skora/tarihe göre sıralama.
- **LocalStorage Kalıcılığı & Seed Verisi:** İlk açılışta 4 gerçekçi örnek deney otomatik yüklenir; yapılan tüm değişiklikler tarayıcıda kalıcı olarak saklanır. Tek tıkla **"Örnek Verileri Sıfırla"** özelliği bulunur.
- **JSON Dışa Aktarma (Export JSON):** Tüm deney kayıtlarını tek tıkla `.json` dosyası olarak indirme.
- **Responsive Modern SaaS Tasarımı:** Koyu slate tema, yüksek kontrastlı tipografi ve mobil/masaüstü uyumlu arayüz.

---

## 🛠️ Kullanılan Teknolojiler

| Teknoloji | Açıklama |
| --- | --- |
| **React 19** | Bileşen tabanlı kullanıcı arayüzü |
| **TypeScript** | Tip güvenli veri modelleri ve bileşenler |
| **Vite** | Hızlı geliştirme sunucusu ve üretim derlemesi |
| **Tailwind CSS v4** | Utility-first modern responsive tasarım |
| **Lucide React** | Minimalist ve tutarlı SVG ikon seti |
| **LocalStorage API** | Sunucusuz istemci taraflı veri kalıcılığı |

---

## 📁 Klasör Yapısı

```text
├── netlify.toml
├── package.json
├── screenshots/
│   └── .gitkeep
└── src/
    ├── Interfaces/
    │   └── Experiment.ts
    ├── Components/
    │   ├── Navbar.tsx
    │   ├── StatsCards.tsx
    │   ├── FilterBar.tsx
    │   ├── ExperimentCard.tsx
    │   ├── ExperimentModal.tsx
    │   └── DeleteConfirmModal.tsx
    ├── Pages/
    │   └── Dashboard.tsx
    ├── data/
    │   └── seedData.ts
    ├── App.tsx
    ├── index.css
    └── main.tsx
```

---

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için:

```bash
# 1. Depoyu klonlayın
git clone https://github.com/<kullanici-adiniz>/modelbench.git
cd modelbench

# 2. Bağımlılıkları yükleyin
npm install

# 3. Geliştirme sunucusunu başlatın
npm run dev
```

Üretim (production) derlemesi almak için:

```bash
npm run build
```

---

## 📸 Ekran Görüntüleri

Uygulamaya ait ekran görüntülerini `screenshots/` klasörüne ekleyerek aşağıdaki bağlantıları güncelleyebilirsiniz:

![ModelBench Ana Pano](./screenshots/dashboard.png)
![Yeni Deney Ekleme Modalı](./screenshots/aadd-modal.png)

---

## 📄 Lisans

Bu proje eğitim ve portföy amaçlı geliştirilmiştir.
