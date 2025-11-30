import React from 'react';
import { ScrollText, Coins } from 'lucide-react';

export default function LaporanKeuangan() {
  return (
    <main className="flex-1 ml-64 p-8 bg-blue-50/30 min-h-screen font-sans">
      <h2 className="text-2xl font-semibold text-slate-800 mb-8">
        Laporan Keuangan
      </h2>

      <section className="flex flex-col md:flex-row items-center gap-8 mb-10">
        <div className="flex-shrink-0 relative">
           <div className="bg-white p-6 rounded-full border-4 border-blue-100 shadow-sm z-10 relative">
             <ScrollText size={80} className="text-slate-400" strokeWidth={1.5} />
           </div>
           <div className="absolute bottom-0 right-0 bg-yellow-400 text-yellow-800 p-2 rounded-full border-2 border-white z-20">
              <Coins size={24} />
           </div>
        </div>

        <div className="bg-navy-dark rounded-2xl p-8 shadow-lg flex-1 w-full relative overflow-hidden">
            <h3 className="text-white text-xl font-medium mb-6 relative z-10">
                Total Amount of Reimbursement
            </h3>
            <div className="bg-white rounded-xl p-4 w-full relative z-10">
                <p className="text-3xl text-slate-600 font-medium">Rp. XXX.XXX</p>
            </div>
            <div className="absolute right-0 bottom-0 opacity-5 text-white pointer-events-none">
                <Coins size={150} />
            </div>
        </div>
      </section>

      <div className="space-y-4">
        <ReportItemCard title="Title Pengajuan" amount="Rp. XXX.XXX,00" />
        <ReportItemCard title="Title Pengajuan" amount="Rp. XXX.XXX,00" />
        <ReportItemCard title="Title Pengajuan" amount="Rp. XXX.XXX,00" />
      </div>

    </main>
  );
}

function ReportItemCard({ title, amount }) {
    return (
      <div className="bg-white rounded-xl flex overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-shadow h-16 items-center">
        <div className="bg-green-500 w-3 h-full mr-4"></div>
        
        <div className="flex-1 flex justify-between items-center pr-6 py-3">
           <span className="font-medium text-slate-700 text-sm md:text-base flex-1">{title}</span>
           <span className="text-slate-500 text-sm md:text-base flex-1 text-center">{amount}</span>
           <button className="text-blue-500 text-sm hover:underline font-medium hover:text-blue-700 transition-colors">
             Lihat Detail
           </button>
        </div>
      </div>
    );
  }