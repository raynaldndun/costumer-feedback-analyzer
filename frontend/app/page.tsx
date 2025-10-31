
'use client'; 

import { useState, FormEvent } from 'react';
import axios from 'axios';

// Definisikan tipe Response dari FastAPI
interface SentimentResult {
  label: string;
  score: number;
}

const BACKEND_URL = "http://localhost:8000/predict";

export default function Home() {
  const [text, setText] = useState<string>(''); // State untuk Fitur 1: Input
  const [result, setResult] = useState<SentimentResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fungsi untuk mengirim data ke Backend
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      // Mengirim POST request ke FastAPI (Fitur 3: Integrasi)
      const response = await axios.post<SentimentResult>(BACKEND_URL, { text });
      setResult(response.data); 
    } catch (err) {
      setError("Gagal koneksi. Pastikan FastAPI berjalan di Port 8000.");
    } finally {
      setLoading(false);
    }
  };

  // Fungsi untuk menentukan tampilan berdasarkan hasil (Termasuk Fitur 4: Alert Prioritas Tinggi)
  const getDisplayInfo = (label: string, score: number) => {
    const percentage = (score * 100).toFixed(0);
    let icon = '⚫';
    let color = 'text-gray-600';
    let suggestion = 'Tindak lanjut standar.';

    if (label === 'positif') {
      icon = '🟢'; 
      color = 'text-green-600'; 
      suggestion = 'Ulasan positif! Pertahankan kualitas layanan.';
    } else if (label === 'negatif') {
      icon = '🔴'; 
      color = 'text-red-600'; 
      suggestion = 'Tinjau keluhan ini segera untuk perbaikan.';
      
      // Logika Prioritas Tinggi: Jika sentimen sangat negatif (score < 0.2)
      if (score < 0.2) {
        suggestion = '🚨 PRIORITAS TINGGI: Hubungi pelanggan secepatnya untuk penyelesaian masalah!';
      }
    } else if (label === 'netral') {
      icon = '🟡'; 
      color = 'text-yellow-600'; 
      suggestion = 'Informasi netral. Coba kumpulkan lebih banyak data.';
    }
    return { icon, color, suggestion, percentage };
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-8 sm:p-24 bg-gray-50">
      <h1 className="text-3xl font-extrabold mb-8 text-gray-800">
        Aplikasi Web Analisis Umpan Balik - Rey
      </h1>
      
      <form onSubmit={handleSubmit} className="w-full max-w-xl bg-white p-8 rounded-xl shadow-lg">
        <label htmlFor="feedback" className="block text-sm font-medium text-black-700 mb-3">
          Input Ulasan Pelanggan:
        </label>
        <textarea
          id="feedback"
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Contoh: Saya kecewa dengan layanan pengiriman yang sangat lama."
          required
          className="w-full p-3 border border-black-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 mb-5 fontstyle:black" 
        />
        <button
          type="submit"
          disabled={loading || text.trim() === ''}
          className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-blue-400 transition"
        >
          {loading ? '⏳ Menganalisis...' : 'Analisis Sentimen'}
        </button>
      </form>

      {/* Menampilkan Hasil Analisis */}
      {result && (
        <div className="mt-8 w-full max-w-xl bg-white p-6 rounded-xl shadow-2xl border-t-4 border-blue-500">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Hasil Klasifikasi</h2>
          
          <div className="space-y-4">
            <p className="text-lg">
              <span className="font-semibold text-gray-600">Sentimen:</span>
              <span className={`ml-2 text-xl font-extrabold ${getDisplayInfo(result.label, result.score).color}`}>
                {getDisplayInfo(result.label, result.score).icon} {result.label.toUpperCase()} ({getDisplayInfo(result.label, result.score).percentage}%)
              </span>
            </p>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mt-3 text-gray-700">
               <span className="font-bold">Saran:</span> {getDisplayInfo(result.label, result.score).suggestion}
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-8 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg w-full max-w-xl">
          {error}
        </div>
      )}
    </main>
  );
}