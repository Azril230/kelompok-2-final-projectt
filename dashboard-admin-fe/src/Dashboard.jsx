import React from 'react';
import { FileText } from 'lucide-react';

export default function Dashboard() {
  return (
    <main className="flex-1 ml-64 p-8 bg-blue-50/30 min-h-screen font-sans">
      <header className="mb-6 bg-white p-4 rounded-lg shadow-sm border border-blue-100">
        <h2 className="text-xl font-medium text-slate-700">
          Selamat datang, <span className="font-bold">userName !</span>
        </h2>
      </header>

      <section className="bg-white rounded-xl p-8 mb-8 shadow-sm flex items-center justify-between border border-blue-100 relative overflow-hidden">
        <div className="z-10">
          <div className="bg-slate-100 p-4 rounded-full inline-block mb-2">
              <FileText size={48} className="text-slate-400" />
          </div>
        </div>
        <div className="flex-1 text-center z-10">
          <h3 className="text-2xl font-medium text-slate-600">Here's the recap for today !</h3>
        </div>
      </section>

      <div className="space-y-6">
        <div className="bg-navy-dark rounded-xl overflow-hidden shadow-lg">
          <div className="p-4 border-b border-slate-700">
            <h3 className="text-white font-medium">Latest Reimbursement Request</h3>
          </div>
          <div className="p-4 bg-navy-dark">
            <div className="bg-white rounded-lg p-3 flex justify-between items-center pl-0 overflow-hidden">
              <div className="w-2 h-10 bg-yellow-400 mr-3 rounded-r-md"></div>
              <span className="flex-1 font-medium text-slate-700">Title Pengajuan</span>
              <span className="flex-1 text-center text-slate-500">Rp. XXX.XXX,00</span>
              <button className="text-blue-500 font-medium text-sm mr-4 hover:underline">Lihat Detail</button>
            </div>
          </div>
        </div>

        <div className="bg-navy-dark rounded-xl overflow-hidden shadow-lg">
          <div className="p-4 border-b border-slate-700">
            <h3 className="text-white font-medium">Total Reimbursement Request</h3>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatusCard label="Approved" count="123" color="bg-green-500" />
            <StatusCard label="Pending" count="123" color="bg-yellow-400" />
            <StatusCard label="Rejected" count="123" color="bg-red-500" />
          </div>
        </div>

        <div className="bg-navy-dark rounded-xl overflow-hidden shadow-lg">
            <div className="p-4 border-b border-slate-700">
            <h3 className="text-white font-medium">Total Amount of Reimbursement</h3>
          </div>
          <div className="p-6">
            <div className="bg-white rounded-lg p-4 w-full">
              <p className="text-2xl text-slate-500 font-light">Rp. XXX.XXX</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function StatusCard({ label, count, color }) {
  return (
    <div className="bg-white rounded-lg flex overflow-hidden h-16 items-center">
      <div className={`${color} w-8 h-full flex items-center justify-center`}>
        <span className="text-[10px] font-bold text-white -rotate-90 tracking-widest uppercase">{label}</span>
      </div>
      <div className="flex-1 flex justify-center items-center">
        <span className="text-2xl font-bold text-slate-800">{count}</span>
      </div>
    </div>
  );
}