import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { Link } from 'react-router-dom';
import { CheckCircle, Clock, TrendingUp, Activity, AlertCircle, PieChart, BarChart2 } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/complaints/analytics');
      setStats(data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <div className="text-center py-10 font-medium text-slate-500">Loading analytics...</div>;
  if (!stats) return <div className="text-center py-10 font-bold text-red-500">Failed to load analytics.</div>;

  const statusChartData = {
    labels: ['Pending', 'In Progress', 'Resolved'],
    datasets: [
      {
        data: [
          stats.pending || 0,
          stats.inProgress || 0,
          stats.resolved || 0,
        ],
        backgroundColor: ['#f59e0b', '#8b5cf6', '#10b981'],
        borderWidth: 0,
      },
    ],
  };

  const categoryChartData = {
    labels: stats.categories?.map(c => c._id) || [],
    datasets: [
      {
        label: 'Complaints',
        data: stats.categories?.map(c => c.count) || [],
        backgroundColor: '#6366f1',
        borderRadius: 4,
      },
    ],
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Admin Dashboard</h2>
          <p className="mt-1 text-sm text-slate-500 font-medium tracking-wide">
            Platform wide analytics and complaint metrics
          </p>
        </div>
        <button
          onClick={fetchData}
          className="inline-flex items-center justify-center px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition-colors focus:ring-2 focus:ring-indigo-500/20"
        >
          <TrendingUp className="w-4 h-4 mr-2" />
          Refresh Data
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Link to="/admin/complaints" className="bg-white block overflow-hidden rounded-2xl shadow-sm border border-slate-200/60 transition-shadow hover:shadow-md group">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-indigo-50 p-3 rounded-xl border border-indigo-100 group-hover:scale-110 transition-transform">
                <Activity className="h-6 w-6 text-indigo-600" aria-hidden="true" />
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">Total Complaints</dt>
                  <dd className="text-2xl font-bold text-slate-900">{stats.total}</dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-indigo-50/50 px-5 py-3 border-t border-slate-100 group-hover:bg-indigo-50 transition-colors">
             <div className="text-xs font-semibold text-indigo-600 flex items-center">All time records</div>
          </div>
        </Link>

        <Link to="/admin/complaints" className="bg-white block overflow-hidden rounded-2xl shadow-sm border border-slate-200/60 transition-shadow hover:shadow-md group">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-amber-50 p-3 rounded-xl border border-amber-100 group-hover:scale-110 transition-transform">
                <AlertCircle className="h-6 w-6 text-amber-600" aria-hidden="true" />
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">Pending Actions</dt>
                  <dd className="text-2xl font-bold text-slate-900">{stats.pending}</dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-amber-50/50 px-5 py-3 border-t border-slate-100 group-hover:bg-amber-50 transition-colors">
             <div className="text-xs font-semibold text-amber-600 flex items-center">Requires attention</div>
          </div>
        </Link>

        <Link to="/admin/complaints" className="bg-white block overflow-hidden rounded-2xl shadow-sm border border-slate-200/60 transition-shadow hover:shadow-md group">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-purple-50 p-3 rounded-xl border border-purple-100 group-hover:scale-110 transition-transform">
                <Clock className="h-6 w-6 text-purple-600" aria-hidden="true" />
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">In Progress</dt>
                  <dd className="text-2xl font-bold text-slate-900">{stats.inProgress}</dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-purple-50/50 px-5 py-3 border-t border-slate-100 group-hover:bg-purple-50 transition-colors">
             <div className="text-xs font-semibold text-purple-600 flex items-center">Being worked on</div>
          </div>
        </Link>

        <Link to="/admin/complaints" className="bg-white block overflow-hidden rounded-2xl shadow-sm border border-slate-200/60 transition-shadow hover:shadow-md group">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-emerald-50 p-3 rounded-xl border border-emerald-100 group-hover:scale-110 transition-transform">
                <CheckCircle className="h-6 w-6 text-emerald-600" aria-hidden="true" />
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">Resolved Issues</dt>
                  <dd className="text-2xl font-bold text-slate-900">{stats.resolved}</dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-emerald-50/50 px-5 py-3 border-t border-slate-100 group-hover:bg-emerald-50 transition-colors">
             <div className="text-xs font-semibold text-emerald-600 flex items-center">Successfully closed</div>
          </div>
        </Link>
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 shadow-sm border border-slate-200/60 rounded-3xl">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
             <PieChart className="w-5 h-5 mr-2 text-indigo-500" />
             Status Distribution
          </h3>
          <div className="h-72 flex justify-center items-center">
             {statusChartData ? (
                 <Pie data={statusChartData} options={{ maintainAspectRatio: false }} />
             ) : (
                 <div className="text-slate-400 font-medium">No data available</div>
             )}
          </div>
        </div>
        
        <div className="bg-white p-6 shadow-sm border border-slate-200/60 rounded-3xl">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
             <BarChart2 className="w-5 h-5 mr-2 text-violet-500" />
             Complaints by Category
          </h3>
          <div className="h-72 flex justify-center items-center">
             {categoryChartData ? (
                 <Bar data={categoryChartData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
             ) : (
                 <div className="text-slate-400 font-medium">No data available</div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
