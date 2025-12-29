
import React from 'react';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <div className="relative bg-white overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold mb-6">
            <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
            Modul Kimia Kelas XI
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
            Kuasai <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Laju Reaksi</span> Kimia
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0">
            Belajar jadi lebih seru dengan simulasi virtual dan game interaktif. Berbasis sintaks PBL (Problem Based Learning) untuk mengasah logika berpikir kritis.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button 
              onClick={onStart}
              className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all transform hover:-translate-y-1"
            >
              Mulai Belajar Sekarang
            </button>
            <div className="text-sm text-slate-500 font-medium">
              Karya oleh: <span className="text-slate-900">Vania Agatha Manggar Sari</span>
            </div>
          </div>
        </div>
        <div className="flex-1 relative">
          <div className="relative z-10 w-full aspect-video rounded-3xl shadow-2xl overflow-hidden border-8 border-white">
            <img 
              src="https://picsum.photos/seed/chemistry/800/450" 
              alt="Chemistry Lab" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-orange-400 rounded-full blur-3xl opacity-20"></div>
          <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-indigo-400 rounded-full blur-3xl opacity-20"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
