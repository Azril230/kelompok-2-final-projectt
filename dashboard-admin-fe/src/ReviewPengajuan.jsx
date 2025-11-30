import React, { useState } from 'react';
import { Image, ChevronLeft } from 'lucide-react';

export default function ReviewPengajuan({ onBack }) {
  const [keputusan, setKeputusan] = useState(null); 

  return (
    <main className="flex-1 ml-64 p-8 bg-white min-h-screen font-sans">
      
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-2xl font-semibold text-slate-800">Review Pengajuan</h2>
      </div>

      <div className="flex flex-col md:flex-row gap-10 mb-10">
        
        <div className="flex-1 space-y-6">
            
            <div className="relative">
                <input 
                    type="text" 
                    placeholder="Judul"
                    disabled
                    className="w-full bg-slate-100/50 text-slate-600 rounded-xl px-4 py-3 border border-slate-200 shadow-md outline-none placeholder-slate-400"
                />
            </div>
            
            <div className="relative">
                <input 
                    type="text" 
                    placeholder="Nominal"
                    disabled
                    className="w-full bg-slate-100/50 text-slate-600 rounded-xl px-4 py-3 border border-slate-200 shadow-md outline-none placeholder-slate-400"
                />
            </div>

            <div className="relative">
                <textarea 
                    placeholder="Keterangan"
                    disabled
                    rows={6}
                    className="w-full bg-slate-100/50 text-slate-600 rounded-xl px-4 py-3 border border-slate-200 shadow-md outline-none resize-none placeholder-slate-400"
                ></textarea>
            </div>
        </div>

        <div className="flex-1 flex items-center justify-center">
            <div className="text-navy-dark">
                <Image size={180} strokeWidth={1.5} />
            </div>
        </div>
      </div>

      <div className="bg-navy-dark rounded-2xl p-8 shadow-lg mb-8">
        <h3 className="text-white text-xl font-medium mb-8 text-center">Review Pengajuan</h3>
        
        <div className="flex items-center justify-between mb-6 px-2">
            <span className="text-slate-200 font-light text-lg">Keputusan Pengajuan</span>
            
            <div className="flex gap-4">
                <button 
                    onClick={() => setKeputusan('diterima')}
                    className={`px-8 py-2 rounded-xl font-bold transition-all ${
                        keputusan === 'diterima' 
                        ? 'bg-white text-navy-dark shadow-[0_0_15px_rgba(255,255,255,0.5)] scale-105'
                        : 'bg-white text-navy-dark hover:bg-slate-200'
                    }`}
                >
                    Diterima
                </button>

                <button 
                    onClick={() => setKeputusan('ditolak')}
                    className={`px-8 py-2 rounded-xl font-bold transition-all ${
                        keputusan === 'ditolak' 
                        ? 'bg-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.5)] scale-105'
                        : 'bg-red-500 text-white hover:bg-red-600'
                    }`}
                >
                    Ditolak
                </button>
            </div>
        </div>

        <div>
            <textarea 
                placeholder="Keterangan"
                rows={5}
                className="w-full bg-slate-50 rounded-xl px-4 py-3 outline-none text-slate-800 placeholder-slate-400"
            ></textarea>
        </div>
      </div>

      <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 rounded-xl font-bold text-xl shadow-lg transition-transform active:scale-[0.99]">
        Submit Review
      </button>

    </main>
  );
}