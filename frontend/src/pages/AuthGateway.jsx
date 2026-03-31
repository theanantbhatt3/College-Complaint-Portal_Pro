import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ShieldCheck } from 'lucide-react';

const AuthGateway = () => {
  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-8 py-12 shadow-2xl rounded-3xl border border-white dark:border-slate-800 w-full max-w-lg mx-auto transform transition-all">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Welcome to Portal
        </h2>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400 font-medium">
          Please select your role to continue
        </p>
      </div>

      <div className="space-y-4">
        <Link
          to="/student/login"
          className="group relative flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl hover:border-indigo-500 hover:shadow-lg hover:-translate-y-1 transition-all overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-xl">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div className="text-left">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Student Login</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">File & track complaints</p>
            </div>
          </div>
          <div className="text-indigo-500 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all">
            &rarr;
          </div>
        </Link>

        <Link
          to="/admin/login"
          className="group relative flex items-center justify-between p-6 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl hover:border-emerald-500 hover:shadow-lg hover:-translate-y-1 transition-all overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div className="text-left">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Admin Login</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Manage portal & analytics</p>
            </div>
          </div>
          <div className="text-emerald-500 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all">
            &rarr;
          </div>
        </Link>
      </div>
    </div>
  );
};

export default AuthGateway;
