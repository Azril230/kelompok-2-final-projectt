import React from 'react';
import { LayoutDashboard, FileText, BookOpen, User, LogOut } from 'lucide-react';

export default function Sidebar({ activePage, onNavigate, onLogout }) {
  return (
    <aside className="w-64 bg-navy-dark text-white flex flex-col fixed h-full z-50">
      
      <div className="p-6 flex items-center gap-3">
        <div className="bg-blue-500 p-2 rounded-lg">
          <LayoutDashboard size={24} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold tracking-wide">FundHub</h1>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        
        <div 
          onClick={() => onNavigate('dashboard')} 
          className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all ${
            activePage === 'dashboard' 
            ? 'bg-blue-600/30 text-blue-400 border-r-4 border-blue-400' 
            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <LayoutDashboard size={20} />
          <span className="font-medium">Dashboard</span>
        </div>

        <div 
          onClick={() => onNavigate('pengajuan')} 
          className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all ${
            activePage === 'pengajuan' 
            ? 'bg-blue-600/30 text-blue-400 border-r-4 border-blue-400' 
            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <FileText size={20} />
          <span className="font-medium">Daftar Pengajuan</span>
        </div>

        <div 
          onClick={() => onNavigate('laporan')} 
          className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all ${
            activePage === 'laporan' 
            ? 'bg-blue-600/30 text-blue-400 border-r-4 border-blue-400' 
            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <BookOpen size={20} />
          <span className="font-medium">Laporan Keuangan</span>
        </div>

        <div 
          onClick={() => onNavigate('profile')} 
          className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-all ${
            activePage === 'profile' 
            ? 'bg-blue-600/30 text-blue-400 border-r-4 border-blue-400' 
            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          <User size={20} />
          <span className="font-medium">Profile</span>
        </div>

      </nav>

      <div className="p-6">
      
        <button 
          onClick={onLogout}
          className="w-full bg-primary-red hover:bg-red-600 text-white py-3 rounded-lg flex items-center justify-center gap-2 font-semibold transition-colors"
        >
          <LogOut size={20} />
          Log Out
        </button>
      </div>
      
    </aside>
  );
}