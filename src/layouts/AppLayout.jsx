import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import TopBar from '../components/ui/TopBar';
import BottomTabNav from '../components/ui/BottomTabNav';
import Navbar from '../components/Navbar';

const AppLayout = () => {
  const location = useLocation();

  const isPublicRoute =
    !location.pathname.startsWith('/admin') &&
    !location.pathname.startsWith('/pos') &&
    !location.pathname.startsWith('/login') &&
    !location.pathname.startsWith('/register');

  return (
    <div className="min-h-screen w-full flex justify-center bg-[#09090b] text-zinc-100 font-sans relative overflow-x-hidden">
      {/* Halos neón ambientales de fondo */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-28 w-[420px] h-[420px] rounded-full bg-[#ff007f]/10 blur-[140px]" />
        <div className="absolute top-1/3 -right-32 w-[380px] h-[380px] rounded-full bg-[#fbbf24]/5 blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 w-[360px] h-[360px] rounded-full bg-[#ff007f]/10 blur-[150px]" />
      </div>

      {/* Navbar Desktop */}
      <div className="fixed top-0 left-0 right-0 z-50 hidden md:block">
        {isPublicRoute && <Navbar />}
      </div>

      <div className="w-full md:max-w-7xl md:mx-auto min-h-screen bg-transparent relative flex flex-col z-10">
        {isPublicRoute && <TopBar />}

        <main
          className={`flex-1 ${
            isPublicRoute ? 'pt-16 pb-20 md:pt-28 md:pb-0' : ''
          }`}
        >
          <Outlet />
        </main>

        {isPublicRoute && <BottomTabNav />}
      </div>
    </div>
  );
};

export default AppLayout;
