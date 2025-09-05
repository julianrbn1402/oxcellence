
import React from 'react';
import { HourglassIcon } from './icons';

const Card: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700/50 flex items-center">
        <div className="p-3 rounded-full bg-orange-500/10 mr-4">
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-400">{title}</p>
            <p className="text-2xl font-bold text-slate-100">{value}</p>
        </div>
    </div>
);

const HangingWaiting: React.FC = () => {
  return (
    <div className="animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card title="Plan Waiting Time" value="5.1 Menit" icon={<HourglassIcon className="h-6 w-6 text-orange-400" />} />
            <Card title="Aktual Waiting Time" value="6.3 Menit" icon={<HourglassIcon className="h-6 w-6 text-orange-400" />} />
        </div>
      <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700/50">
        <h2 className="text-xl font-semibold mb-4 text-slate-200">Detail Konten</h2>
        <p className="text-slate-400">
          Konten untuk halaman "Hanging dan Waiting HD by Plan vs Aktual" akan dijabarkan nanti.
          Area ini akan menampilkan data terkait waktu tunggu dan hambatan operasional.
        </p>
         <div className="mt-6 h-64 bg-slate-700/50 rounded-md flex items-center justify-center">
            <p className="text-slate-500">Placeholder untuk Analisis Waktu Tunggu</p>
        </div>
      </div>
    </div>
  );
};

export default HangingWaiting;
