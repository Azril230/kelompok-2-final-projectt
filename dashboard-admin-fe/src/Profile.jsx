import React from 'react';
import { User, Pencil } from 'lucide-react';

export default function Profile() {
  return (
    <main className="flex-1 ml-64 p-8 bg-blue-50/30 min-h-screen font-sans">
      <h2 className="text-2xl font-semibold text-slate-800 mb-6">
        Profile
      </h2>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        
        <div className="p-8 border-b border-dashed border-slate-300 flex items-center">
            
            <div className="flex flex-col items-center mr-10">
                <div className="relative">
                    <div className="w-24 h-24 bg-navy-dark rounded-full flex items-center justify-center text-white border-4 border-white shadow-md">
                        <User size={56} />
                    </div>
                    <div className="absolute bottom-0 right-0 bg-white p-1.5 rounded-full border border-slate-200 shadow-sm cursor-pointer hover:bg-slate-50">
                        <Pencil size={14} className="text-navy-dark" />
                    </div>
                </div>
                <p className="text-xs text-slate-400 mt-3 tracking-wide">ID : XXXXXXXXXXXXXXX</p>
            </div>

            <div className="flex-1 flex justify-center">
                <h3 className="text-3xl font-semibold text-navy-dark tracking-wide">Profile</h3>
            </div>
            
            <div className="w-24"></div> 
        </div>

        <div className="p-8 space-y-6">
            
            <div>
                <label className="block text-slate-600 font-medium mb-2 pl-1">Username</label>
                <div className="bg-white border border-slate-300 rounded-xl p-3 shadow-sm">
                    <input 
                        type="text" 
                        value="userName" 
                        readOnly 
                        className="w-full bg-transparent outline-none text-slate-700 font-medium"
                    />
                </div>
            </div>

            <div>
                <label className="block text-slate-600 font-medium mb-2 pl-1">Jabatan</label>
                <div className="bg-white border border-slate-300 rounded-xl p-3 shadow-sm">
                    <input 
                        type="text" 
                        value="userJabatan" 
                        readOnly 
                        className="w-full bg-transparent outline-none text-slate-700 font-medium"
                    />
                </div>
            </div>

            <div>
                <label className="block text-slate-600 font-medium mb-2 pl-1">Email</label>
                <div className="bg-white border border-slate-300 rounded-xl p-3 shadow-sm">
                    <input 
                        type="email" 
                        value="user@example.com" 
                        readOnly 
                        className="w-full bg-transparent outline-none text-slate-700 font-medium"
                    />
                </div>
            </div>

        </div>
      </div>
    </main>
  );
}