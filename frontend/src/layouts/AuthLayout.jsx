import React from 'react';
import { Outlet } from 'react-router-dom';
import loginImage from '../assets/login-image.jpeg';

const AuthLayout = () => {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center font-sans overflow-hidden bg-slate-900">
      {/* Background Image - Full Bleed */}
      <div 
        className="absolute inset-0 z-0 scale-105"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center brightness-[0.7] dark:brightness-[0.4] transition-all duration-1000"
          style={{ backgroundImage: `url(${loginImage})` }} 
        />
        {/* Gradient Overlay for better readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-purple-900/40 to-black/60 z-10" />
      </div>

      {/* Decorative Blob */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/30 rounded-full blur-[128px] pointer-events-none z-10 animate-pulse mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-[128px] pointer-events-none z-10 animate-pulse mix-blend-screen" />

      {/* Main Content Area */}
      <div className="relative z-20 w-full px-4 sm:px-6 lg:px-8 py-12 flex flex-col items-center">
        {/* Optional Logo/Brand Text above the card */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-2 drop-shadow-lg">
            Portal<span className="text-indigo-400">Pro</span>
          </h1>
          <p className="text-slate-200 text-sm sm:text-base font-medium drop-shadow-md">
            The next-generation campus resolution hub
          </p>
        </div>

        {/* The Card Router Outlet (AuthGateway, StudentLogin, AdminLogin) */}
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
