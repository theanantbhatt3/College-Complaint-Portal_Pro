import React, { useEffect, useState } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { Search, Edit, Trash2 } from 'lucide-react';

const AdminComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Search and Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  
  // Interactive UI State
  const [expandedId, setExpandedId] = useState(null);

  const statuses = ['Pending', 'In Progress', 'Resolved'];
  const categories = ['Infrastructure', 'Academic', 'Hostel', 'Administrative', 'Other'];

  const fetchComplaints = async () => {
    try {
      const { data } = await api.get('/complaints');
      setComplaints(data);
    } catch (err) {
      toast.error('Failed to load complaints');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you certain you want to permanently delete this complaint?')) {
      try {
        await api.delete(`/complaints/${id}`);
        setComplaints(complaints.filter(c => c._id !== id));
        toast.success('Complaint deleted successfully');
      } catch (err) {
        toast.error('Failed to delete complaint');
      }
    }
  };

  // Premium table status select styling
  const getStatusSelectStyle = (status) => {
    switch (status) {
      case 'Pending': return 'bg-slate-50 text-slate-700 border-slate-200 focus:bg-white';
      case 'In Progress': return 'bg-amber-50 text-amber-700 border-amber-200 focus:bg-white';
      case 'Resolved': return 'bg-emerald-50 text-emerald-700 border-emerald-200 focus:bg-white';
      default: return 'bg-slate-50 text-slate-700 border-slate-200 focus:bg-white';
    }
  };

  // Handling status update directly from table
  const handleStatusUpdate = async (id, newStatus) => {
    try {
      const { data } = await api.put(`/complaints/${id}/status`, { status: newStatus });
      setComplaints(complaints.map(c => c._id === data._id ? data : c));
      toast.success('Status updated successfully');
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  // Handling admin response update directly from detail pane
  const handleResponseUpdate = async (id, newResponse) => {
    try {
      const { data } = await api.put(`/complaints/${id}/status`, { adminResponse: newResponse });
      setComplaints(complaints.map(c => c._id === data._id ? data : c));
      toast.success('Admin response updated');
    } catch (err) {
      toast.error('Failed to update admin response');
    }
  };

  const filteredComplaints = complaints.filter(c => 
    (c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.user?.email?.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter === 'All' || c.status === statusFilter) &&
    (categoryFilter === 'All' || c.category === categoryFilter)
  );

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Manage Complaints</h2>
          <p className="mt-1 text-sm text-slate-500 font-medium">
            View, track, and resolve all institutional complaints in real-time.
          </p>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/60 flex flex-col md:flex-row gap-4 items-center justify-between">
         <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by Title, Name, or Email..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 w-full bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm font-medium"
            />
         </div>
         <div className="flex w-full md:w-auto gap-4">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="flex-1 md:w-48 bg-slate-50 border border-slate-200 text-slate-700 text-sm font-medium rounded-xl focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 appearance-none"
            >
              <option value="All">All Statuses</option>
              {statuses.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="flex-1 md:w-48 bg-slate-50 border border-slate-200 text-slate-700 text-sm font-medium rounded-xl focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 appearance-none"
            >
              <option value="All">All Categories</option>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
         </div>
      </div>

      {/* Table view */}
      <div className="bg-white shadow-sm border border-slate-200/60 rounded-2xl overflow-hidden">
        <ul className="divide-y divide-slate-100">
          {loading ? (
             <li className="px-6 py-12 text-center text-sm font-medium text-slate-500">
                Loading components...
             </li>
          ) : filteredComplaints.length === 0 ? (
             <li className="px-6 py-12 text-center text-sm font-medium text-slate-500">
                No complaints match your filters.
             </li>
          ) : (
            filteredComplaints.map((complaint) => (
              <li key={complaint._id} className="relative transition-colors border-l-2 border-transparent">
                {/* Main Row summary */}
                <div 
                  className={`px-6 py-5 hover:bg-slate-50/80 transition-colors cursor-pointer flex flex-col sm:flex-row gap-4 sm:items-center justify-between ${expandedId === complaint._id ? "bg-slate-50/80" : ""}`}
                  onClick={(e) => {
                     if(e.target.tagName !== 'SELECT' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'TEXTAREA') {
                        setExpandedId(expandedId === complaint._id ? null : complaint._id);
                     }
                  }}
                >
                   {/* Left side details */}
                   <div className="flex-1 min-w-0 flex items-start sm:items-center gap-4">
                      {/* Avatar */}
                      <div className="hidden sm:flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-indigo-50 border border-indigo-100">
                         <span className="text-indigo-600 font-bold text-sm">
                            {complaint.user?.name?.charAt(0).toUpperCase()}
                         </span>
                      </div>
                      
                      <div className="min-w-0 flex-1">
                         <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                               {complaint.title}
                            </h3>
                            {complaint.status === 'Pending' && <span className="w-2 h-2 rounded-full bg-amber-500" title="Needs Attention"></span>}
                         </div>
                         <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
                            <span className="flex items-center">
                               {complaint.user?.name}
                            </span>
                            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-slate-300"></span>
                            <span>{new Date(complaint.createdAt).toLocaleDateString()}</span>
                            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-slate-300"></span>
                            <span className="truncate max-w-[120px]">{complaint.category}</span>
                            <span className={`px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider font-bold ${
                               complaint.priority === 'High' ? 'text-red-700 bg-red-50' : 
                               complaint.priority === 'Medium' ? 'text-amber-700 bg-amber-50' : 'text-emerald-700 bg-emerald-50'
                            }`}>
                               {complaint.priority}
                            </span>
                         </div>
                      </div>
                   </div>
                   
                   {/* Right side controls */}
                   <div className="flex items-center gap-3 self-end sm:self-auto ml-14 sm:ml-0">
                      <select
                        value={complaint.status}
                        onChange={(e) => handleStatusUpdate(complaint._id, e.target.value)}
                        className={`text-xs font-bold rounded-xl px-3 py-1.5 outline-none cursor-pointer border shadow-sm transition-all focus:ring-2 focus:ring-offset-1 focus:ring-indigo-500 ${getStatusSelectStyle(complaint.status)}`}
                      >
                         {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      
                      <div className="flex gap-2 border-l border-slate-200 pl-3">
                         <button 
                            onClick={(e) => { e.stopPropagation(); handleDelete(complaint._id); }} 
                            className="text-slate-400 hover:text-red-500 bg-white hover:bg-red-50 border border-slate-200 hover:border-red-200 w-8 h-8 rounded-lg flex justify-center items-center transition-all shadow-sm"
                            title="Delete Complaint"
                         >
                            <Trash2 className="h-4 w-4"/>
                         </button>
                      </div>
                   </div>
                </div>

                {/* Smooth Expandable Details Section */}
                <div 
                   className={`transition-all duration-300 ease-in-out overflow-hidden ${expandedId === complaint._id ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}
                >
                   <div className="p-6 bg-[#F8FAFC] border-t border-slate-100 shadow-inner">
                      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                         {/* Left Column - Details */}
                         <div className="space-y-6">
                            <div>
                               <h4 className="flex items-center text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                  <svg className="w-4 h-4 mr-1.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                  Description
                               </h4>
                               <p className="text-sm font-medium text-slate-700 bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm leading-relaxed whitespace-pre-wrap">
                                  {complaint.description}
                               </p>
                            </div>
                            
                            <div>
                               <h4 className="flex items-center text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                  <svg className="w-4 h-4 mr-1.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" /></svg>
                                  Sender Details
                               </h4>
                               <div className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm flex items-center gap-3">
                                  <div className="h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 border border-slate-200 flex">
                                     <span className="text-slate-600 font-bold m-auto">
                                        {complaint.user?.name?.charAt(0).toUpperCase()}
                                     </span>
                                  </div>
                                  <div>
                                     <p className="text-sm font-bold text-slate-800">{complaint.user?.name}</p>
                                     <p className="text-xs font-medium text-slate-500">{complaint.user?.email}</p>
                                  </div>
                               </div>
                            </div>
                            
                            {complaint.attachment && (
                               <div>
                                  <h4 className="flex items-center text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                                     <svg className="w-4 h-4 mr-1.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
                                     Attachment
                                  </h4>
                                  <a 
                                     href={`http://localhost:5000/${complaint.attachment}`} 
                                     target="_blank" 
                                     rel="noreferrer"
                                     className="inline-flex items-center px-4 py-2.5 bg-white border border-slate-200 shadow-sm rounded-xl text-sm font-bold text-indigo-600 hover:bg-slate-50 hover:border-indigo-200 hover:shadow-md transition-all group w-full sm:w-auto"
                                  >
                                     <svg className="w-5 h-5 mr-3 text-indigo-400 group-hover:text-indigo-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                                     View Attached Document
                                  </a>
                               </div>
                            )}
                         </div>
                         
                         {/* Right Column - Action / Response */}
                         <div>
                            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 h-full flex flex-col">
                               <h4 className="flex items-center text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-100 pb-3">
                                  <svg className="w-4 h-4 mr-2 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                                  Admin Resolution Note
                               </h4>
                               <div className="flex-1 flex flex-col relative">
                                  <textarea
                                     className="flex-1 w-full text-sm font-medium p-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:bg-white focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-colors resize-none placeholder-slate-400 min-h-[140px]"
                                     placeholder="Leave a detailed resolution note or status update that the student will see..."
                                     defaultValue={complaint.adminResponse}
                                     onBlur={(e) => {
                                        if(e.target.value !== complaint.adminResponse) {
                                           handleResponseUpdate(complaint._id, e.target.value);
                                        }
                                     }}
                                  ></textarea>
                                  
                                  <div className="mt-4 flex items-center justify-between text-xs font-semibold text-slate-500 bg-slate-50 py-2 px-3 rounded-lg border border-slate-100">
                                     <div className="flex items-center">
                                        <svg className="w-4 h-4 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                                        Auto-saves on blur
                                     </div>
                                     <span className="text-[10px] uppercase tracking-wider text-slate-400">Visible to student</span>
                                  </div>
                               </div>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default AdminComplaints;
