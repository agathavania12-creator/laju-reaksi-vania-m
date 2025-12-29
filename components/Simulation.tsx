
import React, { useState, useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  type: 'A' | 'B';
}

const Simulation: React.FC = () => {
  const [temperature, setTemperature] = useState(25);
  const [concentration, setConcentration] = useState(1);
  const [isReacting, setIsReacting] = useState(false);
  const [products, setProducts] = useState(0);
  const [effectiveCollisions, setEffectiveCollisions] = useState(0);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const requestRef = useRef<number>(null);
  const lastUpdateRef = useRef<number>(0);

  // Inisialisasi atau Update Partikel saat Konsentrasi berubah
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const particleCount = Math.floor(15 * concentration);
    const newParticles: Particle[] = [];
    
    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * (temperature / 10),
        vy: (Math.random() - 0.5) * (temperature / 10),
        color: '#6366f1', // Indigo untuk A
        type: 'A'
      });
      newParticles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * (temperature / 10),
        vy: (Math.random() - 0.5) * (temperature / 10),
        color: '#f97316', // Orange untuk B
        type: 'B'
      });
    }
    particlesRef.current = newParticles;
  }, [concentration]);

  // Update Kecepatan Partikel saat Suhu berubah
  useEffect(() => {
    particlesRef.current.forEach(p => {
      const speedScale = (temperature / 25); // Baseline 25 derajat
      const angle = Math.atan2(p.vy, p.vx);
      const currentSpeed = Math.sqrt(p.vx * p.vx + p.vy * p.vy) || 1;
      const newSpeed = (Math.random() + 0.5) * (temperature / 15);
      p.vx = Math.cos(angle) * newSpeed;
      p.vy = Math.sin(angle) * newSpeed;
    });
  }, [temperature]);

  const animate = (time: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update & Draw Particles
    particlesRef.current.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;

      // Bounce Walls
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      // Draw Particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      // Glow effect based on temperature
      if (temperature > 60) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
      } else {
        ctx.shadowBlur = 0;
      }
      ctx.closePath();

      // Simple Collision Detection for visualization
      if (isReacting && i % 2 === 0) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const p2 = particlesRef.current[j];
          if (p.type !== p2.type) {
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 10) { // Collision detected
              // Only "effective" if temperature is high enough or random chance
              const isEffective = Math.random() < (temperature / 150) + 0.1;
              if (isEffective) {
                // Visual spark
                ctx.beginPath();
                ctx.arc((p.x + p2.x)/2, (p.y + p2.y)/2, 15, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
                ctx.fill();
                ctx.closePath();
              }
            }
          }
        }
      }
    });

    // Update Progress if reacting
    if (isReacting && products < 100) {
      const rate = (temperature * concentration) / 250;
      setProducts(prev => {
        const next = prev + rate;
        if (next >= 100) {
          setIsReacting(false);
          return 100;
        }
        return next;
      });
      setEffectiveCollisions(prev => prev + (temperature > 50 ? 2 : 1));
    }

    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isReacting, temperature, concentration, products]);

  const handleStart = () => {
    setProducts(0);
    setEffectiveCollisions(0);
    setIsReacting(true);
  };

  const handleReset = () => {
    setIsReacting(false);
    setProducts(0);
    setEffectiveCollisions(0);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Controls */}
      <div className="lg:col-span-1 space-y-8 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-6 flex items-center gap-3">
          <i className="fa-solid fa-vial-circle-check text-indigo-600"></i> Kontrol Lab
        </h2>
        
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex justify-between font-bold">
              <label className="text-slate-700">Suhu Reaksi</label>
              <span className="text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{temperature}°C</span>
            </div>
            <input 
              type="range" min="5" max="100" step="5"
              value={temperature}
              onChange={(e) => setTemperature(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <p className="text-[10px] text-slate-400">Mempengaruhi energi kinetik dan kecepatan gerak partikel.</p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between font-bold">
              <label className="text-slate-700">Konsentrasi Reaktan</label>
              <span className="text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{concentration} M</span>
            </div>
            <input 
              type="range" min="0.2" max="3" step="0.2"
              value={concentration}
              onChange={(e) => setConcentration(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <p className="text-[10px] text-slate-400">Mempengaruhi jumlah partikel dalam ruang reaksi.</p>
          </div>
        </div>

        <div className="pt-4 space-y-3">
          <button 
            disabled={isReacting}
            onClick={handleStart}
            className={`w-full py-4 rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2
              ${isReacting ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 text-white shadow-indigo-100 hover:bg-indigo-700'}`}
          >
            <i className={`fa-solid ${isReacting ? 'fa-spinner fa-spin' : 'fa-play'}`}></i> 
            {isReacting ? 'Reaksi Berjalan...' : 'Mulai Reaksi'}
          </button>
          <button 
            onClick={handleReset}
            className="w-full py-4 bg-white text-slate-600 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-rotate-left"></i> Reset Lab
          </button>
        </div>
      </div>

      {/* Visualizer */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-slate-900 rounded-3xl p-1 shadow-2xl relative overflow-hidden h-[450px] border-8 border-slate-800">
          <div className="absolute top-4 left-4 z-10 flex gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-indigo-500/20 backdrop-blur-md text-indigo-300 text-[10px] font-bold uppercase tracking-wider rounded-full border border-indigo-500/30">
              <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
              Zat A (Konsentrasi)
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-500/20 backdrop-blur-md text-orange-300 text-[10px] font-bold uppercase tracking-wider rounded-full border border-orange-500/30">
              <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
              Zat B (Konsentrasi)
            </div>
          </div>

          {isReacting && (
             <div className="absolute top-4 right-4 z-10">
               <div className="px-3 py-1.5 bg-emerald-500 text-white text-[10px] font-bold uppercase rounded-full animate-bounce">
                 Reaksi Aktif
               </div>
             </div>
          )}

          <canvas 
            ref={canvasRef} 
            width={800} 
            height={450} 
            className="w-full h-full cursor-crosshair"
          />
          
          <div className="absolute bottom-6 left-6 right-6 grid grid-cols-2 gap-4">
             <div className="bg-black/40 backdrop-blur-sm p-3 rounded-2xl border border-white/10">
                <div className="text-[10px] text-white/50 font-bold uppercase">Tumbukan Efektif</div>
                <div className="text-xl font-black text-white">{Math.floor(effectiveCollisions / 10)} <span className="text-[10px] font-normal text-white/60">kali</span></div>
             </div>
             <div className="bg-black/40 backdrop-blur-sm p-3 rounded-2xl border border-white/10">
                <div className="text-[10px] text-white/50 font-bold uppercase">Energi Kinetik</div>
                <div className="text-xl font-black text-white">{(temperature * 1.5).toFixed(0)} <span className="text-[10px] font-normal text-white/60">Joul</span></div>
             </div>
          </div>
        </div>

        {/* Analytics Card */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
          {products >= 100 && (
            <div className="absolute inset-0 bg-emerald-500/10 backdrop-blur-[2px] z-10 flex items-center justify-center">
              <div className="bg-white px-6 py-3 rounded-2xl shadow-xl border border-emerald-100 flex items-center gap-3">
                <i className="fa-solid fa-circle-check text-emerald-500 text-2xl"></i>
                <span className="font-bold text-slate-900">Reaksi Selesai! Produk Terbentuk 100%</span>
              </div>
            </div>
          )}
          
          <h3 className="text-xl font-bold text-slate-900 mb-6">Analisis Laju Reaksi</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex justify-between text-sm font-bold text-slate-500 uppercase tracking-wider">
                <span>Pembentukan Produk (C)</span>
                <span className="text-indigo-600">{Math.round(products)}%</span>
              </div>
              <div className="w-full h-6 bg-slate-100 rounded-full overflow-hidden p-1">
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${products >= 100 ? 'bg-emerald-500' : 'bg-gradient-to-r from-indigo-500 to-indigo-600 shadow-lg shadow-indigo-200'}`}
                  style={{ width: `${products}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[10px] font-bold text-slate-400">
                <span>REAKTAN (A+B)</span>
                <span>PRODUK (C)</span>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-center min-w-[100px]">
                <div className="text-xs font-bold text-slate-400 uppercase mb-1">Laju (V)</div>
                <div className="text-4xl font-black text-slate-900">{( (temperature * concentration) / 50).toFixed(2)}</div>
                <div className="text-[10px] text-slate-400">M/detik</div>
              </div>
              <div className="flex-1 p-4 bg-indigo-50 rounded-2xl border border-indigo-100 text-xs text-indigo-900 leading-relaxed italic">
                "Berdasarkan simulasi, semakin tinggi <strong>suhu</strong> dan <strong>konsentrasi</strong>, semakin besar frekuensi tumbukan efektif, sehingga laju reaksi (V) semakin cepat."
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Simulation;
