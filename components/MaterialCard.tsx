
import React, { useState } from 'react';
import { PBLPhase } from '../types';
import { MATERIAL_DATA } from '../constants';

const MaterialCard: React.FC = () => {
  const [currentPhase, setCurrentPhase] = useState<number>(0);

  const phases = [
    {
      title: PBLPhase.ORIENTATION,
      icon: "fa-eye",
      content: (
        <div className="space-y-6">
          <p className="text-lg text-slate-700 leading-relaxed">
            Pernahkah kalian memikirkan mengapa kembang api meledak sangat cepat sementara besi berkarat memerlukan waktu berbulan-bulan? Atau mengapa makanan lebih awet jika disimpan di kulkas?
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <img src="https://picsum.photos/seed/rusting/400/250" className="rounded-lg mb-3 w-full h-40 object-cover" />
              <h4 className="font-bold text-slate-900">Perkaratan Besi</h4>
              <p className="text-sm text-slate-500">Berlangsung sangat lambat (minggu/bulan).</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <img src="https://picsum.photos/seed/fireworks/400/250" className="rounded-lg mb-3 w-full h-40 object-cover" />
              <h4 className="font-bold text-slate-900">Ledakan Kembang Api</h4>
              <p className="text-sm text-slate-500">Berlangsung sangat cepat (detik).</p>
            </div>
          </div>
          <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4">
            <p className="font-medium text-indigo-900 italic">"Rumuskanlah masalah: Apa faktor utama yang membedakan kecepatan kedua fenomena di atas?"</p>
          </div>
        </div>
      )
    },
    {
      title: PBLPhase.ORGANIZATION,
      icon: "fa-users",
      content: (
        <div className="space-y-8">
          <p className="text-slate-700">Mari pelajari teori pendukung untuk menjawab permasalahan di atas.</p>
          {MATERIAL_DATA.map((section, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h4 className="text-xl font-bold text-indigo-600 mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.content.map((p, pIdx) => (
                  <li key={pIdx} className="flex gap-3 text-slate-600">
                    <span className="text-indigo-400 font-bold">•</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )
    },
    {
      title: PBLPhase.INVESTIGATION,
      icon: "fa-magnifying-glass",
      content: (
        <div className="space-y-6">
          <h4 className="font-bold text-xl text-slate-900">Ayo Menyelidiki Melalui Simulasi!</h4>
          <p className="text-slate-600">Klik tab <strong>Virtual Lab</strong> di bagian atas navigasi untuk melakukan eksperimen mandiri mengenai pengaruh suhu, konsentrasi, dan luas permukaan.</p>
          <div className="bg-amber-50 rounded-xl p-5 border border-amber-200">
            <h5 className="font-bold text-amber-800 flex items-center gap-2 mb-2">
              <i className="fa-solid fa-lightbulb"></i> Tips Penyelidikan:
            </h5>
            <ul className="list-disc list-inside text-sm text-amber-700 space-y-1">
              <li>Amati pergerakan partikel saat suhu dinaikkan.</li>
              <li>Catat waktu reaksi pada berbagai konsentrasi.</li>
              <li>Gunakan tombol interaktif di lab untuk mengubah variabel.</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: PBLPhase.DEVELOPMENT,
      icon: "fa-file-signature",
      content: (
        <div className="space-y-6">
          <h4 className="font-bold text-xl text-slate-900">Analisis Data Hasil Percobaan</h4>
          <p className="text-slate-600">Gunakan data dari simulasi untuk menentukan orde reaksi dan tetapan laju (k). Ingat persamaan umum:</p>
          <div className="bg-slate-900 text-slate-100 p-8 rounded-2xl font-mono text-center text-2xl shadow-inner">
            V = k [A]<sup>x</sup> [B]<sup>y</sup>
          </div>
          <p className="text-slate-600 text-center italic">Presentasikan hasil analisis kalian dalam bentuk laporan digital atau infografis.</p>
        </div>
      )
    },
    {
      title: PBLPhase.EVALUATION,
      icon: "fa-chart-line",
      content: (
        <div className="space-y-6">
          <h4 className="font-bold text-xl text-slate-900">Refleksi Pembelajaran</h4>
          <p className="text-slate-700">Setelah melewati proses ini, apakah kalian bisa menjelaskan mengapa makanan di kulkas lebih awet? (Jawabannya adalah karena suhu rendah memperlambat laju reaksi pembusukan).</p>
          <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-200">
            <h5 className="font-bold text-emerald-900 mb-2">Checklist Pemahaman:</h5>
            <div className="space-y-2">
              <label className="flex items-center gap-3 text-emerald-800">
                <input type="checkbox" className="w-5 h-5 rounded accent-emerald-600" />
                Mampu mendefinisikan Laju Reaksi
              </label>
              <label className="flex items-center gap-3 text-emerald-800">
                <input type="checkbox" className="w-5 h-5 rounded accent-emerald-600" />
                Mampu menghitung Orde Reaksi
              </label>
              <label className="flex items-center gap-3 text-emerald-800">
                <input type="checkbox" className="w-5 h-5 rounded accent-emerald-600" />
                Memahami Teori Tumbukan
              </label>
            </div>
          </div>
          <p className="text-slate-500 text-sm italic">Selanjutnya, ujilah kemampuanmu di menu **Quiz Interaktif**.</p>
        </div>
      )
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Progress Stepper */}
      <div className="flex justify-between items-center mb-12 relative">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 z-0"></div>
        <div 
          className="absolute top-1/2 left-0 h-1 bg-indigo-600 -translate-y-1/2 z-0 transition-all duration-500"
          style={{ width: `${(currentPhase / (phases.length - 1)) * 100}%` }}
        ></div>
        
        {phases.map((p, idx) => (
          <button 
            key={idx}
            onClick={() => setCurrentPhase(idx)}
            className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center border-4 transition-all duration-300
              ${idx <= currentPhase 
                ? 'bg-indigo-600 border-indigo-200 text-white' 
                : 'bg-white border-slate-200 text-slate-400'}`}
          >
            <i className={`fa-solid ${p.icon}`}></i>
            <div className={`absolute -bottom-8 whitespace-nowrap text-xs font-bold transition-all
              ${idx === currentPhase ? 'text-indigo-600 opacity-100' : 'text-slate-400 opacity-0 md:opacity-100'}`}>
              {p.title}
            </div>
          </button>
        ))}
      </div>

      {/* Content Container */}
      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-indigo-100 border border-slate-100 min-h-[400px]">
        <h2 className="text-3xl font-extrabold text-slate-900 mb-8 flex items-center gap-4">
          <span className="text-indigo-600">0{currentPhase + 1}</span>
          {phases[currentPhase].title}
        </h2>
        {phases[currentPhase].content}
      </div>

      <div className="mt-8 flex justify-between items-center">
        <button 
          disabled={currentPhase === 0}
          onClick={() => setCurrentPhase(prev => prev - 1)}
          className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all
            ${currentPhase === 0 ? 'opacity-0 cursor-default' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'}`}
        >
          <i className="fa-solid fa-arrow-left"></i> Sebelumnya
        </button>
        <button 
          disabled={currentPhase === phases.length - 1}
          onClick={() => setCurrentPhase(prev => prev + 1)}
          className={`px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200
            ${currentPhase === phases.length - 1 ? 'opacity-50' : ''}`}
        >
          {currentPhase === phases.length - 1 ? 'Selesai' : 'Lanjut'} <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
  );
};

export default MaterialCard;
