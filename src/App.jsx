import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  Database,
  BrainCircuit,
  FileText,
  Zap,
  Leaf,
  Wallet,
  Upload,
  Printer,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

const DEFAULT_DATA = [
  { tanggal: '2026-11-01', suhu_celsius: 28, jumlah_orang: 5, hari_kerja: 0, konsumsi_kwh: 18.2 },
  { tanggal: '2026-11-02', suhu_celsius: 31, jumlah_orang: 42, hari_kerja: 1, konsumsi_kwh: 46.5 },
  { tanggal: '2026-11-03', suhu_celsius: 32, jumlah_orang: 45, hari_kerja: 1, konsumsi_kwh: 51.0 },
  { tanggal: '2026-11-04', suhu_celsius: 30, jumlah_orang: 38, hari_kerja: 1, konsumsi_kwh: 42.3 },
  { tanggal: '2026-11-05', suhu_celsius: 29, jumlah_orang: 35, hari_kerja: 1, konsumsi_kwh: 39.8 },
  { tanggal: '2026-11-06', suhu_celsius: 33, jumlah_orang: 40, hari_kerja: 1, konsumsi_kwh: 49.2 },
  { tanggal: '2026-11-07', suhu_celsius: 27, jumlah_orang: 4, hari_kerja: 0, konsumsi_kwh: 15.5 },
  { tanggal: '2026-11-08', suhu_celsius: 28, jumlah_orang: 0, hari_kerja: 0, konsumsi_kwh: 12.0 },
  { tanggal: '2026-11-09', suhu_celsius: 31, jumlah_orang: 44, hari_kerja: 1, konsumsi_kwh: 48.1 },
  { tanggal: '2026-11-10', suhu_celsius: 32, jumlah_orang: 48, hari_kerja: 1, konsumsi_kwh: 53.4 },
  { tanggal: '2026-11-11', suhu_celsius: 30, jumlah_orang: 36, hari_kerja: 1, konsumsi_kwh: 40.9 },
  { tanggal: '2026-11-12', suhu_celsius: 31, jumlah_orang: 40, hari_kerja: 1, konsumsi_kwh: 45.2 },
  { tanggal: '2026-11-13', suhu_celsius: 29, jumlah_orang: 32, hari_kerja: 1, konsumsi_kwh: 37.6 },
  { tanggal: '2026-11-14', suhu_celsius: 28, jumlah_orang: 6, hari_kerja: 0, konsumsi_kwh: 17.8 },
  { tanggal: '2026-11-15', suhu_celsius: 27, jumlah_orang: 2, hari_kerja: 0, konsumsi_kwh: 13.5 },
  { tanggal: '2026-11-16', suhu_celsius: 32, jumlah_orang: 46, hari_kerja: 1, konsumsi_kwh: 51.8 },
  { tanggal: '2026-11-17', suhu_celsius: 33, jumlah_orang: 50, hari_kerja: 1, konsumsi_kwh: 56.2 },
  { tanggal: '2026-11-18', suhu_celsius: 31, jumlah_orang: 39, hari_kerja: 1, konsumsi_kwh: 44.7 },
  { tanggal: '2026-11-19', suhu_celsius: 30, jumlah_orang: 37, hari_kerja: 1, konsumsi_kwh: 41.5 },
  { tanggal: '2026-11-20', suhu_celsius: 32, jumlah_orang: 41, hari_kerja: 1, konsumsi_kwh: 47.9 },
  { tanggal: '2026-11-21', suhu_celsius: 29, jumlah_orang: 8, hari_kerja: 0, konsumsi_kwh: 20.1 },
  { tanggal: '2026-11-22', suhu_celsius: 28, jumlah_orang: 0, hari_kerja: 0, konsumsi_kwh: 12.4 },
  { tanggal: '2026-11-23', suhu_celsius: 31, jumlah_orang: 43, hari_kerja: 1, konsumsi_kwh: 47.3 },
  { tanggal: '2026-11-24', suhu_celsius: 33, jumlah_orang: 47, hari_kerja: 1, konsumsi_kwh: 53.9 },
  { tanggal: '2026-11-25', suhu_celsius: 30, jumlah_orang: 34, hari_kerja: 1, konsumsi_kwh: 39.2 },
  { tanggal: '2026-11-26', suhu_celsius: 31, jumlah_orang: 38, hari_kerja: 1, konsumsi_kwh: 43.8 },
  { tanggal: '2026-11-27', suhu_celsius: 32, jumlah_orang: 44, hari_kerja: 1, konsumsi_kwh: 49.5 },
  { tanggal: '2026-11-28', suhu_celsius: 28, jumlah_orang: 5, hari_kerja: 0, konsumsi_kwh: 16.9 },
  { tanggal: '2026-11-29', suhu_celsius: 27, jumlah_orang: 0, hari_kerja: 0, konsumsi_kwh: 11.8 },
  { tanggal: '2026-11-30', suhu_celsius: 31, jumlah_orang: 45, hari_kerja: 1, konsumsi_kwh: 48.6 }
];

// Algoritma AI Ringan: Multiple Linear Regression (Ordinary Least Squares) murni di Browser
function trainLinearRegression(data) {
  const n = data.length;
  if (n < 4) return { w0: 5, w1: 1.0, w2: 0.5, w3: 2.0 };

  // Inisialisasi bobot dengan Gradient Descent ringan (iterasi cepat < 1 ms)
  let w0 = 0, w1 = 0, w2 = 0, w3 = 0;
  const lr = 0.0005;
  const epochs = 4000;

  for (let e = 0; e < epochs; e++) {
    let dw0 = 0, dw1 = 0, dw2 = 0, dw3 = 0;
    for (let i = 0; i < n; i++) {
      const x1 = data[i].suhu_celsius;
      const x2 = data[i].jumlah_orang;
      const x3 = data[i].hari_kerja;
      const y = data[i].konsumsi_kwh;
      const pred = w0 + w1 * x1 + w2 * x2 + w3 * x3;
      const err = pred - y;
      dw0 += err;
      dw1 += err * x1;
      dw2 += err * x2;
      dw3 += err * x3;
    }
    w0 -= (lr * dw0) / n;
    w1 -= (lr * dw1) / n;
    w2 -= (lr * dw2) / n;
    w3 -= (lr * dw3) / n;
  }

  return { w0, w1, w2, w3 };
}

const TARIF_LISTRIK = 1444; // Rp per kWh
const FAKTOR_EMISI = 0.85;  // kg CO2e per kWh (Indonesia grid)

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [data, setData] = useState(DEFAULT_DATA);

  // State simulasi prediksi AI
  const [suhu, setSuhu] = useState(31);
  const [orang, setOrang] = useState(40);
  const [hariKerja, setHariKerja] = useState(1);

  // Training model otomatis saat data berubah
  const model = useMemo(() => trainLinearRegression(data), [data]);

  // Gabungkan data aktual + hasil prediksi AI untuk grafik
  const chartData = useMemo(() => {
    return data.map((row) => {
      const pred = Math.max(
        0,
        Number((model.w0 + model.w1 * row.suhu_celsius + model.w2 * row.jumlah_orang + model.w3 * row.hari_kerja).toFixed(1))
      );
      return {
        ...row,
        tanggalPendek: row.tanggal.slice(5),
        prediksi_kwh: pred,
        emisi_kg: Number((row.konsumsi_kwh * FAKTOR_EMISI).toFixed(1))
      };
    });
  }, [data, model]);

  // Statistik ringkasan
  const totalKwh = data.reduce((sum, r) => sum + r.konsumsi_kwh, 0);
  const avgKwh = totalKwh / data.length;
  const totalBiaya = totalKwh * TARIF_LISTRIK;
  const totalEmisi = totalKwh * FAKTOR_EMISI;

  // Hasil prediksi simulasi interaktif
  const prediksiSimulasi = Math.max(
    0,
    Number((model.w0 + model.w1 * suhu + model.w2 * orang + model.w3 * hariKerja).toFixed(2))
  );
  const estimasiBiayaHarian = prediksiSimulasi * TARIF_LISTRIK;
  const estimasiEmisiHarian = prediksiSimulasi * FAKTOR_EMISI;

  // Upload file CSV
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      const lines = text.trim().split('\n');
      const parsed = [];
      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',');
        if (cols.length >= 5) {
          parsed.push({
            tanggal: cols[0].trim(),
            suhu_celsius: parseFloat(cols[1]),
            jumlah_orang: parseFloat(cols[2]),
            hari_kerja: parseInt(cols[3], 10),
            konsumsi_kwh: parseFloat(cols[4])
          });
        }
      }
      if (parsed.length > 0) setData(parsed);
    };
    reader.readAsText(file);
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <Leaf size={26} />
          <span>WattWise AI</span>
        </div>

        <button className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
          <LayoutDashboard size={18} /> Dashboard
        </button>
        <button className={`nav-btn ${activeTab === 'data' ? 'active' : ''}`} onClick={() => setActiveTab('data')}>
          <Database size={18} /> Pengolahan Data
        </button>
        <button className={`nav-btn ${activeTab === 'predict' ? 'active' : ''}`} onClick={() => setActiveTab('predict')}>
          <BrainCircuit size={18} /> Prediksi AI
        </button>
        <button className={`nav-btn ${activeTab === 'report' ? 'active' : ''}`} onClick={() => setActiveTab('report')}>
          <FileText size={18} /> Laporan
        </button>

        <div className="sidebar-footer">
          <strong>Kayla Az-Zahra</strong><br />
          NPM: 28421003<br />
          Green Computing & Sustainable AI
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="header">
          <div>
            <h1>
              {activeTab === 'dashboard' && 'Dashboard Konsumsi Energi'}
              {activeTab === 'data' && 'Pengolahan Dataset Energi'}
              {activeTab === 'predict' && 'Simulasi Prediksi AI'}
              {activeTab === 'report' && 'Laporan Keberlanjutan & Evaluasi'}
            </h1>
            <p>Prediksi konsumsi listrik & emisi karbon berbasis AI ringan (Zero Backend Overhead)</p>
          </div>
          <span className="badge-green">Mode Green Computing: Aktif</span>
        </div>

        {/* TAB 1: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <>
            <div className="stats-grid">
              <div className="card">
                <div className="stat-label"><Zap size={16} color="#16a34a" /> Total Konsumsi</div>
                <div className="stat-value">{totalKwh.toFixed(1)} kWh</div>
                <div className="stat-sub">Rata-rata {avgKwh.toFixed(1)} kWh / hari</div>
              </div>
              <div className="card">
                <div className="stat-label"><Wallet size={16} color="#2563eb" /> Estimasi Biaya</div>
                <div className="stat-value">Rp {Math.round(totalBiaya).toLocaleString('id-ID')}</div>
                <div className="stat-sub">Tarif Rp 1.444 / kWh</div>
              </div>
              <div className="card">
                <div className="stat-label"><Leaf size={16} color="#15803d" /> Jejak Karbon</div>
                <div className="stat-value">{totalEmisi.toFixed(1)} kg CO₂e</div>
                <div className="stat-sub">Faktor emisi 0,85 kg/kWh</div>
              </div>
              <div className="card">
                <div className="stat-label"><BrainCircuit size={16} color="#7c3aed" /> Model AI</div>
                <div className="stat-value">Ringan</div>
                <div className="stat-sub">Linear Regression (&lt;1 ms)</div>
              </div>
            </div>

            <div className="card" style={{ marginBottom: 20 }}>
              <h3 style={{ marginBottom: 14, fontSize: '1.05rem' }}>Grafik Aktual vs. Prediksi AI (kWh)</h3>
              <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="tanggalPendek" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="konsumsi_kwh" name="Aktual (kWh)" stroke="#16a34a" strokeWidth={2.5} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="prediksi_kwh" name="Prediksi AI (kWh)" stroke="#2563eb" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card">
              <h3 style={{ marginBottom: 14, fontSize: '1.05rem' }}>Tren Emisi Karbon Harian (kg CO₂e)</h3>
              <div style={{ width: '100%', height: 240 }}>
                <ResponsiveContainer>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="tanggalPendek" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="emisi_kg" name="Emisi (kg CO₂e)" fill="#0f766e" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        )}

        {/* TAB 2: PENGOLAHAN DATA */}
        {activeTab === 'data' && (
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <h3 style={{ fontSize: '1.1rem' }}>Dataset Historis ({data.length} Baris)</h3>
                <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
                  Format CSV: <code>tanggal,suhu_celsius,jumlah_orang,hari_kerja,konsumsi_kwh</code>
                </p>
              </div>
              <label className="btn-primary">
                <Upload size={16} /> Upload CSV
                <input type="file" accept=".csv" onChange={handleFileUpload} hidden />
              </label>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Tanggal</th>
                    <th>Suhu (°C)</th>
                    <th>Jumlah Orang</th>
                    <th>Status Hari</th>
                    <th>Konsumsi (kWh)</th>
                    <th>Emisi (kg CO₂e)</th>
                  </tr>
                </thead>
                <tbody>
                  {chartData.map((row, idx) => (
                    <tr key={idx}>
                      <td>{row.tanggal}</td>
                      <td>{row.suhu_celsius}°C</td>
                      <td>{row.jumlah_orang}</td>
                      <td>{row.hari_kerja === 1 ? 'Hari Kerja' : 'Akhir Pekan'}</td>
                      <td><strong>{row.konsumsi_kwh} kWh</strong></td>
                      <td>{row.emisi_kg} kg</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: PREDIKSI AI */}
        {activeTab === 'predict' && (
          <div className="predict-grid">
            <div className="card">
              <h3 style={{ marginBottom: 18 }}>Input Parameter Simulasi</h3>

              <div className="form-group">
                <label>
                  <span>Suhu Ruangan / Lingkungan</span>
                  <span>{suhu} °C</span>
                </label>
                <input className="slider" type="range" min="22" max="38" value={suhu} onChange={(e) => setSuhu(Number(e.target.value))} />
              </div>

              <div className="form-group">
                <label>
                  <span>Jumlah Orang / Okupansi</span>
                  <span>{orang} orang</span>
                </label>
                <input className="slider" type="range" min="0" max="60" value={orang} onChange={(e) => setOrang(Number(e.target.value))} />
              </div>

              <div className="form-group">
                <label><span>Jenis Hari</span></label>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button
                    className={hariKerja === 1 ? 'btn-primary' : 'nav-btn'}
                    style={hariKerja === 0 ? { border: '1px solid #cbd5e1', color: '#334155', justifyContent: 'center' } : { flex: 1, justifyContent: 'center' }}
                    onClick={() => setHariKerja(1)}
                  >
                    Hari Kerja
                  </button>
                  <button
                    className={hariKerja === 0 ? 'btn-primary' : 'nav-btn'}
                    style={hariKerja === 1 ? { border: '1px solid #cbd5e1', color: '#334155', justifyContent: 'center' } : { flex: 1, justifyContent: 'center' }}
                    onClick={() => setHariKerja(0)}
                  >
                    Akhir Pekan / Libur
                  </button>
                </div>
              </div>
            </div>

            <div className="result-box">
              <p style={{ opacity: 0.85, fontSize: '0.9rem' }}>Hasil Prediksi Konsumsi Listrik</p>
              <div style={{ fontSize: '2.8rem', fontWeight: 700, margin: '8px 0' }}>
                {prediksiSimulasi} kWh
              </div>
              <p style={{ fontSize: '0.95rem', marginBottom: 4 }}>
                Estimasi Biaya: <strong>Rp {Math.round(estimasiBiayaHarian).toLocaleString('id-ID')} / hari</strong>
              </p>
              <p style={{ fontSize: '0.95rem' }}>
                Estimasi Emisi: <strong>{estimasiEmisiHarian.toFixed(2)} kg CO₂e / hari</strong>
              </p>

              <div className="recommendation">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, marginBottom: 6 }}>
                  {prediksiSimulasi > 45 ? <AlertTriangle size={18} color="#fde047" /> : <CheckCircle2 size={18} color="#4ade80" />}
                  Rekomendasi Efisiensi Energi:
                </div>
                {prediksiSimulasi > 45
                  ? 'Beban puncak terdeteksi! Atur suhu AC minimal 25°C, matikan PC yang sedang idle, dan optimalkan pencahayaan alami.'
                  : 'Konsumsi listrik berada pada level efisien. Pertahankan mode hemat daya (sleep/hibernate) pada perangkat yang tidak digunakan.'}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: LAPORAN */}
        {activeTab === 'report' && (
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <h3 style={{ fontSize: '1.15rem' }}>Ringkasan Evaluasi Keberlanjutan</h3>
              <button className="btn-primary no-print" onClick={() => window.print()}>
                <Printer size={16} /> Cetak / Simpan PDF
              </button>
            </div>

            <p style={{ marginBottom: 14 }}>
              <strong>WattWise AI</strong> menganalisis total <strong>{data.length} hari data</strong> dengan konsumsi sebesar <strong>{totalKwh.toFixed(1)} kWh</strong> (estimasi biaya <strong>Rp {Math.round(totalBiaya).toLocaleString('id-ID')}</strong> dan emisi karbon <strong>{totalEmisi.toFixed(1)} kg CO₂e</strong>).
            </p>

            <h4 style={{ marginTop: 18, marginBottom: 8, color: '#0f3d2e' }}>1. Manfaat Lingkungan</h4>
            <ul style={{ paddingLeft: 20, marginBottom: 16 }}>
              <li>Membantu pengelola gedung/kampus memprediksi jam beban puncak lebih awal sehingga penggunaan AC dan perangkat IT dapat ditekan.</li>
              <li>Mengonversi pemakaian listrik langsung ke satuan <strong>kg CO₂e</strong> untuk meningkatkan kesadaran terhadap jejak karbon operasional.</li>
            </ul>

            <h4 style={{ marginTop: 18, marginBottom: 8, color: '#0f3d2e' }}>2. Upaya Efisiensi Komputasi (Green Computing)</h4>
            <ul style={{ paddingLeft: 20 }}>
              <li><strong>Model AI Ringan (Right-Sizing):</strong> Menggunakan <em>Multiple Linear Regression</em> yang berjalan murni di browser tanpa GPU mahal atau model <em>Deep Learning</em> berat.</li>
              <li><strong>Zero Backend Idle Cost:</strong> Tidak memerlukan server <em>backend</em> yang menyala 24 jam terus-menerus sehingga sangat hemat daya.</li>
              <li><strong>Pemrosesan On-Demand:</strong> Kalkulasi dan prediksi hanya dijalankan saat ada perubahan input atau data baru yang diunggah.</li>
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}