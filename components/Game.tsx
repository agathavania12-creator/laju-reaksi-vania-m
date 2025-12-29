
import React, { useState, useEffect } from 'react';

const Game: React.FC = () => {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'end'>('start');
  const [targetType, setTargetType] = useState<string>('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

  const types = ['Suhu Tinggi', 'Konsentrasi Rendah', 'Katalis', 'Luas Permukaan Besar'];
  const speeds = ['Cepat', 'Lambat', 'Cepat', 'Cepat'];

  const spawnNewTarget = () => {
    const idx = Math.floor(Math.random() * types.length);
    setTargetType(types[idx]);
  };

  const handleGuess = (guess: 'Cepat' | 'Lambat') => {
    const targetIdx = types.indexOf(targetType);
    if (speeds[targetIdx] === guess) {
      setScore(s => s + 10);
    } else {
      setScore(s => Math.max(0, s - 5));
    }
    spawnNewTarget();
  };

  useEffect(() => {
    let timer: number;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = window.setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setGameState('end');
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameState('playing');
    spawnNewTarget();
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 text-center">
        {gameState === 'start' && (
          <div className="space-y-6">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mx-auto text-3xl">
              <i className="fa-solid fa-bolt"></i>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900">Game Kecepatan Laju</h2>
            <p className="text-slate-600">Klasifikasikan kondisi berikut apakah akan menghasilkan reaksi yang <span className="font-bold">Cepat</span> atau <span className="font-bold">Lambat</span> secepat mungkin!</p>
            <button 
              onClick={startGame}
              className="px-10 py-4 bg-orange-500 text-white rounded-xl font-bold shadow-xl shadow-orange-100 hover:bg-orange-600 transition-all"
            >
              Mulai Bermain
            </button>
          </div>
        )}

        {gameState === 'playing' && (
          <div className="space-y-12">
            <div className="flex justify-between items-center">
              <div className="text-left">
                <div className="text-xs font-bold text-slate-400 uppercase">Skor</div>
                <div className="text-2xl font-black text-indigo-600">{score}</div>
              </div>
              <div className="text-right">
                <div className="text-xs font-bold text-slate-400 uppercase">Waktu</div>
                <div className={`text-2xl font-black ${timeLeft < 10 ? 'text-rose-600 animate-pulse' : 'text-slate-900'}`}>{timeLeft}s</div>
              </div>
            </div>

            <div className="py-12 px-8 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
              <div className="text-xs font-bold text-indigo-400 uppercase mb-2">Kondisi Saat Ini:</div>
              <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight">{targetType}</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => handleGuess('Cepat')}
                className="py-8 bg-emerald-500 text-white rounded-2xl font-black text-2xl shadow-lg shadow-emerald-100 hover:bg-emerald-600 transition-all transform active:scale-95"
              >
                CEPAT
              </button>
              <button 
                onClick={() => handleGuess('Lambat')}
                className="py-8 bg-rose-500 text-white rounded-2xl font-black text-2xl shadow-lg shadow-rose-100 hover:bg-rose-600 transition-all transform active:scale-95"
              >
                LAMBAT
              </button>
            </div>
          </div>
        )}

        {gameState === 'end' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold text-slate-900">Waktu Habis!</h2>
            <div className="text-6xl font-black text-indigo-600">{score}</div>
            <p className="text-slate-500 font-medium">Luar biasa! Kamu memahami faktor-faktor laju reaksi.</p>
            <button 
              onClick={startGame}
              className="px-10 py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all"
            >
              Main Lagi
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Game;
