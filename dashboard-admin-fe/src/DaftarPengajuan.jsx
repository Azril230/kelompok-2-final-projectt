import React from 'react';
import { FileText, ClipboardList } from 'lucide-react';

export default function DaftarPengajuan({ onNavigate }) {
  return (
    <main className="flex-1 ml-64 p-8 bg-blue-50/30 min-h-screen font-sans">
      <h2 className="text-2xl font-semibold text-slate-800 mb-6">
        Daftar Pengajuan Reimbursement
      </h2>

      <section className="bg-white rounded-xl p-6 mb-8 shadow-sm flex items-center border border-blue-50 relative overflow-hidden">
        <div className="mr-8 z-10">
            <div className="bg-slate-100 p-4 rounded-full inline-block border-4 border-white shadow-sm">
              <ClipboardList size={64} className="text-slate-400" strokeWidth={1.5} />
            </div>
        </div>
        <div className="flex-1 text-center z-10">
          <h3 className="text-2xl font-medium text-slate-600 tracking-wide">
            Do not forget to review the requests !
          </h3>
        </div>
        <div className="absolute right-0 top-0 opacity-[0.03] pointer-events-none">
            <FileText size={150} />
        </div>
      </section>

      <div className="space-y-4">
        <RequestCard 
            color="bg-green-500" 
            title="Pembelian Perlengkapan Kantor" 
            amount="Rp. 1.500.000,00" 
            onClick={() => onNavigate('review')} 
        />
        <RequestCard 
            color="bg-red-500" 
            title="Biaya Perjalanan Dinas" 
            amount="Rp. 750.000,00" 
            onClick={() => onNavigate('review')} 
        />
        <RequestCard 
            color="bg-yellow-400" 
            title="Reimbursement Makan Siang" 
            amount="Rp. 250.000,00" 
            onClick={() => onNavigate('review')} 
        />
      </div>
    </main>
  );
}

function RequestCard({ title, amount, color, onClick }) {
  return (
    <div className="bg-white rounded-xl flex overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-shadow h-16 items-center">
      <div className={`${color} w-3 h-full mr-4`}></div>
      <div className="flex-1 flex justify-between items-center pr-6 py-3">
          <span className="font-medium text-slate-700 text-sm md:text-base flex-1">{title}</span>
          <span className="text-slate-500 text-sm md:text-base flex-1 text-center">{amount}</span>
          <button 
            onClick={onClick}
            className="text-blue-500 text-sm hover:underline font-medium hover:text-blue-700 transition-colors"
          >
            Lihat Detail
          </button>
      </div>
    </div>
  );
}