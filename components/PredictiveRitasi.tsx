
import React from 'react';
import { ChartBarIcon } from './icons';

const Card: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700/50 flex items-center">
        <div className="p-3 rounded-full bg-sky-500/10 mr-4">
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-400">{title}</p>
            <p className="text-2xl font-bold text-slate-100">{value}</p>
        </div>
    </div>
);


const PredictiveRitasi: React.FC = () => {
  return (
    <div className="animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card title="Target Ritasi Harian" value="1,250 Rit" icon={<ChartBarIcon className="h-6 w-6 text-sky-400" />} />
            <Card title="Prediksi Ritasi Hari Ini" value="1,198 Rit" icon={<ChartBarIcon className="h-6 w-6 text-sky-400" />} />
        </div>
      <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700/50">
        <h2 className="text-xl font-semibold mb-4 text-slate-200">Detail Konten</h2>
        <p className="text-slate-400">
          Konten untuk halaman "Predictive Ritasi" akan dijabarkan nanti.
          Area ini akan menampilkan model prediksi untuk jumlah ritasi (perjalanan angkut) harian.
        </p>
        <div className="mt-6 h-64 bg-slate-700/50 rounded-md flex items-center justify-center">
            <p className="text-slate-500">Placeholder untuk Grafik Prediksi</p>
        </div>
      </div>
    </div>
  );
};

export default PredictiveRitasi;
