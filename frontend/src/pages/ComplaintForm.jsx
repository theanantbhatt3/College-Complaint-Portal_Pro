import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { FileText, ArrowRight, Tag, UploadCloud, CheckCircle2 } from 'lucide-react';

const ComplaintForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Other',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const categories = ['Academics', 'Hostel', 'Infrastructure', 'IT Support', 'Other'];

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/complaints', formData);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit complaint');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-in zoom-in duration-300">
        <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-emerald-500" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Complaint Submitted!</h2>
        <p className="text-slate-400">Taking you back to the dashboard...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight">New Complaint</h1>
        <p className="text-slate-400 mt-2">Please provide detailed information to help us resolve the issue quickly.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-500 pointer-events-none">
          <FileText className="w-48 h-48 -mr-16 -mt-16 text-indigo-500" />
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-200 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-300 ml-1">Complaint Title</label>
            <input
              type="text"
              name="title"
              required
              className="block w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-white placeholder-slate-600 transition-all outline-none"
              placeholder="E.g., Wi-Fi not working in Hostel Block B"
              value={formData.title}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-300 ml-1">Category</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Tag className="h-5 w-5 text-slate-500" />
                </div>
                <select
                  name="category"
                  required
                  className="block w-full pl-10 px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-white appearance-none transition-all outline-none cursor-pointer"
                  value={formData.category}
                  onChange={handleChange}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat} className="text-slate-900">{cat}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-300 ml-1">Attachment (Optional)</label>
              <div className="relative cursor-pointer">
                <div className="block w-full px-4 py-3 bg-slate-950 border border-slate-800 border-dashed rounded-xl text-slate-500 text-center hover:bg-slate-900 transition-colors">
                  <UploadCloud className="w-5 h-5 mx-auto mb-1 opacity-50" />
                  <span className="text-sm">Click to upload image</span>
                </div>
                <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-xs" />
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-300 ml-1">Description</label>
            <textarea
              name="description"
              required
              rows={5}
              className="block w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-white placeholder-slate-600 transition-all outline-none resize-none"
              placeholder="Describe your issue in detail..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="pt-4 flex justify-end">
            <button
              onClick={() => navigate('/dashboard')}
              type="button"
              className="px-6 py-3 mr-4 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`group relative flex items-center justify-center py-3 px-8 border border-transparent rounded-xl text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 focus:ring-offset-slate-900 transition-all shadow-lg shadow-indigo-500/20 ${loading ? 'opacity-75 cursor-not-allowed' : ''}`}
            >
              {loading ? (
                 <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Submitting...
                 </span>
              ) : (
                <span className="flex items-center gap-2">
                  Submit Complaint
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ComplaintForm;
