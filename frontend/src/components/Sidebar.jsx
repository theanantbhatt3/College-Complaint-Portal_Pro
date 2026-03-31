import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  FilePlus, 
  List, 
  LogOut, 
  ShieldCheck, 
  GraduationCap,
  Settings
} from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const studentLinks = [
    { name: 'Dashboard', path: '/student/dashboard', icon: LayoutDashboard },
    { name: 'Submit Complaint', path: '/student/submit', icon: FilePlus },
    { name: 'My Complaints', path: '/student/complaints', icon: List },
    { name: 'Settings', path: '/student/settings', icon: Settings },
  ];

  const adminLinks = [
    { name: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Complaints Hub', path: '/admin/complaints', icon: List },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const links = user?.role === 'admin' ? adminLinks : studentLinks;

  return (
    <div className="hidden md:flex md:w-72 md:flex-col md:fixed md:inset-y-0 bg-white dark:bg-[#0B1120] border-r border-slate-200 dark:border-slate-800 shadow-2xl transition-colors duration-200">
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex items-center flex-shrink-0 h-20 px-6 border-b border-slate-200 dark:border-slate-800/60 bg-white dark:bg-[#0B1120] transition-colors duration-200">
          <GraduationCap className="w-8 h-8 text-indigo-600 dark:text-indigo-400 mr-3" />
          <span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
            Portal<span className="text-indigo-600 dark:text-indigo-400 font-extrabold">Pro</span>
          </span>
        </div>
        
        <div className="flex-1 flex flex-col overflow-y-auto pt-6 pb-4">
          <nav className="mt-2 flex-1 px-4 space-y-1.5">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={`group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 shadow-[inset_2px_0_0_#4f46e5] dark:shadow-[inset_2px_0_0_#818CF8]'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon
                    className={`mr-3.5 flex-shrink-0 h-5 w-5 transition-colors ${
                      isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400 dark:text-slate-500 group-hover:text-indigo-500 dark:group-hover:text-slate-300'
                    }`}
                  />
                  {link.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="flex-shrink-0 border-t border-slate-200 dark:border-slate-800 p-5 bg-slate-50 dark:bg-[#0B1120] transition-colors duration-200">
          <div className="flex items-center mb-5 px-1">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-0.5 rounded-full mr-3 shadow-lg">
               <div className="bg-white dark:bg-[#0B1120] p-1.5 rounded-full transition-colors duration-200">
                  <ShieldCheck className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
               </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{user?.name}</p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tracking-wide uppercase mt-0.5">{user?.role}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full group flex items-center px-4 py-3 text-sm font-medium rounded-xl text-slate-600 dark:text-slate-300 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400 transition-all duration-200"
          >
            <LogOut className="mr-3.5 flex-shrink-0 h-5 w-5 text-slate-400 dark:text-slate-500 group-hover:text-red-500 dark:group-hover:text-red-400 transition-colors" />
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
