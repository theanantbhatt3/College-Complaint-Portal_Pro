import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { PlusCircle, Clock, CheckCircle, Activity, ChevronRight, FileText, AlertCircle, ArrowRight } from 'lucide-react';
import api from '../services/api';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, pending: 0, resolved: 0 });
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const { data } = await api.get('/complaints/my');
        setRecentComplaints(data.slice(0, 5)); // Just show top 5
        
        const total = data.length;
        const pending = data.filter(c => c.status === 'Pending').length;
        const resolved = data.filter(c => c.status === 'Resolved').length;
        
        setStats({ total, pending, resolved });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const statCards = [
    { name: 'Total Filed', value: stats.total, icon: Activity, color: 'bg-blue-500' },
    { name: 'Pending Review', value: stats.pending, icon: Clock, color: 'bg-amber-500' },
    { name: 'Resolved', value: stats.resolved, icon: CheckCircle, color: 'bg-emerald-500' },
  ];

  if (loading) {
    return <div className="animate-pulse space-y-4">
      <div className="h-8 bg-slate-200 rounded w-1/4"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1,2,3].map(i => <div key={i} className="h-32 bg-slate-200 rounded-xl"></div>)}
      </div>
    </div>;
  }

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Student Overview</h2>
          <p className="mt-1 text-sm text-slate-500 font-medium tracking-wide">
            Track your complaint status and history
          </p>
        </div>
        <Link
          to="/student/submit"
          className="inline-flex items-center justify-center px-4 py-2.5 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 hover:shadow-md transition-all active:scale-95"
        >
          <PlusCircle className="w-5 h-5 mr-2" />
          File New Complaint
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <Link to="/student/complaints" className="bg-white block overflow-hidden rounded-2xl shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow relative group">
          <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-blue-400 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-50 p-3 rounded-xl border border-blue-100">
                <FileText className="h-6 w-6 text-blue-600" aria-hidden="true" />
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">Total Filed</dt>
                  <dd className="text-2xl font-bold text-slate-900">{stats.total}</dd>
                </dl>
              </div>
            </div>
          </div>
        </Link>

        <Link to="/student/complaints" className="bg-white block overflow-hidden rounded-2xl shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow relative group">
          <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-amber-400 to-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-amber-50 p-3 rounded-xl border border-amber-100">
                <Clock className="h-6 w-6 text-amber-600" aria-hidden="true" />
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">Pending</dt>
                  <dd className="text-2xl font-bold text-slate-900">{stats.pending}</dd>
                </dl>
              </div>
            </div>
          </div>
        </Link>

        <Link to="/student/complaints" className="bg-white block overflow-hidden rounded-2xl shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow relative group">
          <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-purple-400 to-fuchsia-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-purple-50 p-3 rounded-xl border border-purple-100">
                <AlertCircle className="h-6 w-6 text-purple-600" aria-hidden="true" />
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">In Progress</dt>
                  <dd className="text-2xl font-bold text-slate-900">{stats.inProgress || 0}</dd>
                </dl>
              </div>
            </div>
          </div>
        </Link>

        <Link to="/student/complaints" className="bg-white block overflow-hidden rounded-2xl shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow relative group">
          <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                <CheckCircle className="h-6 w-6 text-emerald-600" aria-hidden="true" />
              </div>
              <div className="ml-4 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-slate-500 truncate">Resolved</dt>
                  <dd className="text-2xl font-bold text-slate-900">{stats.resolved}</dd>
                </dl>
              </div>
            </div>
          </div>
        </Link>
      </div>

      {/* Recent Complaints List */}
      <div className="bg-white shadow-sm border border-slate-200/60 rounded-2xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="text-lg leading-6 font-semibold text-slate-800">Recent Activity</h3>
          <Link to="/student/complaints" className="text-sm font-semibold text-indigo-600 hover:text-indigo-500 flex items-center transition-colors">
            View All
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
        <ul className="divide-y divide-slate-100">
          {recentComplaints.length === 0 ? (
            <li className="px-6 py-12 text-center">
              <div className="mx-auto w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-3 border border-slate-100">
                <FileText className="h-6 w-6 text-slate-400" />
              </div>
              <p className="text-sm text-slate-500 font-medium">No complaints filed yet.</p>
              <Link to="/student/submit" className="mt-2 inline-block text-indigo-600 hover:underline text-sm font-medium">
                 Get started by filing one
              </Link>
            </li>
          ) : (
            recentComplaints.map((complaint) => (
              <li key={complaint._id} className="hover:bg-slate-50 transition-colors">
                 <Link to={`/student/complaints?id=${complaint._id}`} className="block px-6 py-5">
                   <div className="flex items-center justify-between">
                     <p className="text-sm font-bold text-indigo-600 truncate mr-4">
                       {complaint.title}
                     </p>
                     <div className="ml-2 flex-shrink-0 flex items-center">
                       <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-bold rounded-full border 
                         ${complaint.status === 'Resolved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                           complaint.status === 'In Progress' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                         {complaint.status}
                       </span>
                       <ChevronRight className="ml-3 h-5 w-5 text-slate-400" />
                     </div>
                   </div>
                   <div className="mt-2 sm:flex sm:justify-between">
                     <div className="sm:flex items-center gap-4">
                       <p className="flex items-center text-sm text-slate-500 font-medium">
                         <span className="hidden sm:inline w-1.5 h-1.5 rounded-full bg-slate-300 mr-2"></span>
                         {complaint.category}
                       </p>
                       <p className="mt-2 flex items-center text-sm text-slate-500 font-medium sm:mt-0">
                         Priority: <span className="ml-1 text-slate-700">{complaint.priority}</span>
                       </p>
                     </div>
                     <div className="mt-2 flex items-center text-xs text-slate-400 font-medium sm:mt-0">
                       Filed {new Date(complaint.createdAt).toLocaleDateString()}
                     </div>
                   </div>
                 </Link>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default StudentDashboard;
