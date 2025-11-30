import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import DaftarPengajuan from './DaftarPengajuan';
import LaporanKeuangan from './LaporanKeuangan';
import Profile from './Profile';
import ReviewPengajuan from './ReviewPengajuan';
import Login from './Login';
import Register from './Register';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const [authPage, setAuthPage] = useState('login'); 
  
  const [page, setPage] = useState('dashboard');

  if (!isLoggedIn) {
    if (authPage === 'register') {
      return <Register onSwitchToLogin={() => setAuthPage('login')} />;
    } else {
      return (
        <Login 
          onLogin={() => setIsLoggedIn(true)} 
          onSwitchToRegister={() => setAuthPage('register')} 
        />
      );
    }
  }

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard />;
      case 'pengajuan': return <DaftarPengajuan onNavigate={setPage} />; 
      case 'laporan':   return <LaporanKeuangan />;
      case 'profile':   return <Profile />;
      case 'review':    return <ReviewPengajuan onBack={() => setPage('pengajuan')} />;
      default:          return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen font-sans bg-blue-50/30 text-slate-800">
      <Sidebar 
        activePage={page === 'review' ? 'pengajuan' : page} 
        onNavigate={setPage}
        onLogout={() => {
          setIsLoggedIn(false);
          setAuthPage('login'); 
        }} 
      />
      {renderPage()}
    </div>
  );
}