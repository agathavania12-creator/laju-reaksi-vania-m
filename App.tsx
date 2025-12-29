
import React, { useState } from 'react';
import { PBLPhase } from './types';
import { APP_AUTHOR } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MaterialCard from './components/MaterialCard';
import Simulation from './components/Simulation';
import Quiz from './components/Quiz';
import Game from './components/Game';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'materi' | 'simulasi' | 'game' | 'quiz'>('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <>
            <Hero onStart={() => setActiveTab('materi')} />
            <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div onClick={() => setActiveTab('simulasi')} className="cursor-pointer bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
                <div className="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-flask-vial text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold mb-2">Virtual Lab</h3>
                <p className="text-slate-600">Simulasikan faktor-faktor yang mempengaruhi laju reaksi secara virtual dan interaktif.</p>
              </div>
              <div onClick={() => setActiveTab('game')} className="cursor-pointer bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
                <div className="w-14 h-14 bg-orange-50 rounded-xl flex items-center justify-center text-orange-600 mb-6 group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-gamepad text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold mb-2">Game Edukasi</h3>
                <p className="text-slate-600">Bermain sambil belajar mengenai konsep tumbukan dan energi aktivasi yang seru.</p>
              </div>
              <div onClick={() => setActiveTab('quiz')} className="cursor-pointer bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group">
                <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-check-to-slot text-2xl"></i>
                </div>
                <h3 className="text-xl font-bold mb-2">Quiz Interaktif</h3>
                <p className="text-slate-600">Uji pemahamanmu setelah mempelajari materi dengan soal-soal standar UN/UTBK.</p>
              </div>
            </div>
          </>
        );
      case 'materi':
        return <MaterialCard />;
      case 'simulasi':
        return <Simulation />;
      case 'game':
        return <Game />;
      case 'quiz':
        return <Quiz />;
      default:
        return <Hero onStart={() => setActiveTab('materi')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <Footer author={APP_AUTHOR} />
    </div>
  );
};

export default App;
