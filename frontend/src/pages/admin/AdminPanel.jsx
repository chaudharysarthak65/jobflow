import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineUsers, HiOutlineBriefcase, HiOutlineDocumentText, HiOutlineTrash, HiOutlineChartBar } from 'react-icons/hi';
import API from '../../utils/api';
import toast from 'react-hot-toast';

export default function AdminPanel() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [tab, setTab] = useState('stats');
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes] = await Promise.all([
        API.get('/admin/stats'),
        API.get('/admin/users')
      ]);
      setStats(statsRes.data.stats);
      setUsers(usersRes.data.users);
    } catch (err) {
      toast.error('Failed to load admin data');
    }
    setLoading(false);
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this user and all their data?')) return;
    try {
      await API.delete(`/admin/users/${id}`);
      setUsers(users.filter(u => u._id !== id));
      toast.success('User deleted');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-50 dark:bg-dark-950 flex items-center justify-center">
        <div className="animate-spin w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-dark-900 dark:text-white">Admin Panel</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-1">Manage users, jobs, and platform analytics</p>
        </motion.div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {[
              { icon: HiOutlineUsers, label: 'Total Users', value: stats.totalUsers, color: 'from-blue-500 to-blue-600' },
              { icon: HiOutlineUsers, label: 'Job Seekers', value: stats.totalSeekers, color: 'from-green-500 to-green-600' },
              { icon: HiOutlineUsers, label: 'Employers', value: stats.totalEmployers, color: 'from-purple-500 to-purple-600' },
              { icon: HiOutlineBriefcase, label: 'Total Jobs', value: stats.totalJobs, color: 'from-primary-500 to-primary-600' },
              { icon: HiOutlineBriefcase, label: 'Active Jobs', value: stats.activeJobs, color: 'from-teal-500 to-teal-600' },
              { icon: HiOutlineDocumentText, label: 'Applications', value: stats.totalApplications, color: 'from-accent-500 to-pink-600' },
            ].map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="bg-white dark:bg-dark-800 rounded-2xl p-5 border border-dark-100 dark:border-dark-700">
                <div className={`w-10 h-10 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center mb-3`}>
                  <s.icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-2xl font-bold text-dark-900 dark:text-white">{s.value}</p>
                <p className="text-sm text-dark-500 dark:text-dark-400">{s.label}</p>
              </motion.div>
            ))}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {['stats', 'users'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium capitalize transition-all ${tab === t ? 'bg-primary-500 text-white' : 'bg-white dark:bg-dark-800 text-dark-600 dark:text-dark-300 border border-dark-200 dark:border-dark-700'}`}>
              {t}
            </button>
          ))}
        </div>

        {/* Users Table */}
        {tab === 'users' && (
          <div className="bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-100 dark:border-dark-700 bg-dark-50 dark:bg-dark-900">
                  <th className="text-left px-6 py-4 text-xs font-semibold text-dark-500 uppercase">Name</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-dark-500 uppercase">Email</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-dark-500 uppercase">Role</th>
                  <th className="text-left px-6 py-4 text-xs font-semibold text-dark-500 uppercase">Joined</th>
                  <th className="text-right px-6 py-4 text-xs font-semibold text-dark-500 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-100 dark:divide-dark-700">
                {users.map(u => (
                  <tr key={u._id} className="hover:bg-dark-50 dark:hover:bg-dark-700/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-dark-800 dark:text-white">{u.name}</td>
                    <td className="px-6 py-4 text-sm text-dark-500">{u.email}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full capitalize ${
                        u.role === 'admin' ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400' :
                        u.role === 'employer' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400' :
                        'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                      }`}>{u.role}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-dark-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-right">
                      {u.role !== 'admin' && (
                        <button onClick={() => handleDeleteUser(u._id)} className="p-2 text-dark-400 hover:text-danger-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                          <HiOutlineTrash className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
