import React from 'react';
import { Menu, Bell, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocation } from 'react-router-dom';

const Navbar = ({ onMenuClick }) => {
  const { user } = useAuth();
  const location = useLocation();

  const getPageTitle = () => {
     if (location.pathname.includes('dashboard')) return 'Overview Dashboard';
     if (location.pathname.includes('/student/submit')) return 'File a Complaint';
     if (location.pathname.includes('complaints')) return 'Complaints Explorer';
     if (location.pathname.includes('settings')) return 'Account Settings';
     return 'PortalPro';
  };

  return (
    <div className="sticky top-0 z-20 flex-shrink-0 flex h-20 bg-white/80 dark:bg-[#111827]/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-800/60 shadow-sm md:shadow-none transition-colors duration-200">
      <button
        type="button"
        className="px-4 border-r border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 md:hidden"
        onClick={onMenuClick}
      >
        <span className="sr-only">Open sidebar</span>
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>
      
      <div className="flex-1 px-4 sm:px-8 flex justify-between items-center">
        {/* Page Title / Breadcrumb Area */}
        <div className="flex-1 flex items-center">
           <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white tracking-tight hidden sm:block">
              {getPageTitle()}
           </h1>
           <span className="text-xl font-bold text-slate-800 dark:text-white tracking-tight sm:hidden">Portal<span className="text-indigo-600 dark:text-indigo-400">Pro</span></span>
        </div>

        {/* Right Nav */}
        <div className="ml-4 flex items-center md:ml-6 gap-2 sm:gap-4">
          <div className="hidden md:flex relative group">
             <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-500 dark:group-focus-within:text-indigo-400 transition-colors" />
             <input type="text" placeholder="Quick search..." className="pl-9 pr-4 py-2 bg-slate-100/70 dark:bg-slate-800/50 border-transparent dark:text-white dark:focus:bg-[#0B1120] focus:bg-white focus:border-indigo-300 dark:focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-500/20 rounded-full text-sm w-48 transition-all outline-none placeholder-slate-400 dark:placeholder-slate-500" />
          </div>

          <button className="relative bg-white dark:bg-slate-800 p-2 rounded-full text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-slate-700 transition-colors focus:outline-none border border-slate-200 dark:border-slate-700 shadow-sm">
            <span className="sr-only">View notifications</span>
            <Bell className="h-5 w-5" aria-hidden="true" />
            <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-400 dark:bg-red-500 ring-2 ring-white dark:ring-slate-800" />
          </button>
          
          <div className="flex items-center ml-2 pl-2 sm:pl-4 border-l border-slate-200 dark:border-slate-800">
             <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-500 dark:from-indigo-500 dark:to-violet-400 flex items-center justify-center text-white font-bold text-sm shadow-md ring-2 ring-white dark:ring-slate-800">
                {user?.name?.charAt(0).toUpperCase()}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
