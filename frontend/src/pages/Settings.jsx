import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, Monitor, User, Bell, Shield, Key } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';

const Settings = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [isUpdatingEmail, setIsUpdatingEmail] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  // Initialize email when user loads
  React.useEffect(() => {
    if (user?.email) {
      setEmail(user.email);
    }
  }, [user]);

  const handleSave = () => {
    toast.success('Settings updated successfully!');
  };

  const handleUpdateEmail = async () => {
    if (!email || !email.includes('@')) {
      return toast.error('Please enter a valid email address');
    }
    
    setIsUpdatingEmail(true);
    try {
      await api.put('/auth/profile', { email });
      toast.success('Email updated successfully!');
      // Assuming context provider automatically fetches or updates on reload/response
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update email');
    } finally {
      setIsUpdatingEmail(false);
    }
  };

  const handleUpdatePassword = async () => {
    if (!password || password.length < 6) {
      return toast.error('Password must be at least 6 characters');
    }
    
    setIsUpdatingPassword(true);
    try {
      await api.put('/auth/profile', { password });
      toast.success('Password updated successfully!');
      setPassword('');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update password');
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up max-w-4xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">Account Settings</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 font-medium">
          Manage your account preferences and portal settings.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden mt-6">
        <div className="p-6 md:p-8 space-y-8">
          
          {/* Profile Section */}
          <section>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
              <User className="w-5 h-5 mr-2 text-indigo-500" />
              Profile Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Full Name</label>
                <input
                  type="text"
                  disabled
                  value={user?.name || ''}
                  className="block w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-500 dark:text-slate-400 font-medium sm:text-sm cursor-not-allowed"
                />
              </div>
              <div className="flex flex-col">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Email Address</label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white font-medium sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button 
                    onClick={handleUpdateEmail}
                    disabled={isUpdatingEmail || email === user?.email}
                    className="inline-flex items-center justify-center px-4 py-2.5 border border-transparent rounded-xl shadow-sm text-sm font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border-slate-200 dark:border-slate-600 disabled:opacity-50 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    {isUpdatingEmail ? 'Saving...' : 'Update Email'}
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Role</label>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/50 mt-1">
                  {user?.role}
                </span>
              </div>
            </div>
          </section>

          {/* Preferences Section */}
          <section>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
              <Monitor className="w-5 h-5 mr-2 text-indigo-500" />
              App Preferences
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700/50">
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white flex items-center">
                    {theme === 'dark' ? <Moon className="w-4 h-4 mr-2 text-indigo-400" /> : <Sun className="w-4 h-4 mr-2 text-amber-500" />}
                    Dark Mode Theme
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Toggle between light and dark relaxing views.</p>
                </div>
                <button 
                  onClick={toggleTheme}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${theme === 'dark' ? 'bg-indigo-600' : 'bg-slate-300'}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700/50">
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white flex items-center">
                    <Bell className="w-4 h-4 mr-2 text-emerald-500" />
                    Push Notifications
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Receive alerts for complaint status changes.</p>
                </div>
                <button className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none bg-emerald-500">
                  <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
                </button>
              </div>
            </div>
          </section>

          {/* Security Section */}
          <section>
             <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center mb-4 border-b border-slate-100 dark:border-slate-800 pb-2">
              <Shield className="w-5 h-5 mr-2 text-indigo-500" />
              Security
            </h3>
            
            <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-700/50">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                New Password
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter new password..."
                  className="flex-1 px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button 
                  onClick={handleUpdatePassword}
                  disabled={isUpdatingPassword || !password}
                  className="inline-flex items-center justify-center px-4 py-2.5 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-700 disabled:opacity-50 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  <Key className="w-4 h-4 mr-2" />
                  {isUpdatingPassword ? 'Updating...' : 'Update Password'}
                </button>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                If you are an admin, changing this will change the universal admin login.
              </p>
            </div>
          </section>

        </div>
        
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-100 dark:border-slate-800 flex justify-end">
          <button
            onClick={handleSave}
            className="inline-flex items-center justify-center px-6 py-2 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all active:scale-95"
          >
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
