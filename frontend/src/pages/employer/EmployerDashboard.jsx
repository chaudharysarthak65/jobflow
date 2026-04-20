import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineBriefcase, HiOutlineUsers, HiOutlineClipboardList, HiOutlinePlus, HiOutlineTrendingUp } from 'react-icons/hi';
import { fetchMyJobs } from '../../redux/slices/jobSlice';
import toast from 'react-hot-toast';

export default function EmployerDashboard() {
  const dispatch = useDispatch();
  const { myJobs, loading } = useSelector(state => state.jobs);
  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    dispatch(fetchMyJobs()).unwrap().catch(err => toast.error(err || 'Failed to load jobs'));
  }, [dispatch]);

  const totalApplicants = myJobs.reduce((sum, j) => sum + (j.applicationsCount || 0), 0);
  const activeJobs = myJobs.filter(j => j.status === 'active').length;

  const stats = [
    { icon: HiOutlineBriefcase, label: 'Total Jobs', value: myJobs.length, color: 'from-primary-500 to-primary-600' },
    { icon: HiOutlineTrendingUp, label: 'Active Jobs', value: activeJobs, color: 'from-green-500 to-emerald-600' },
    { icon: HiOutlineUsers, label: 'Total Applicants', value: totalApplicants, color: 'from-accent-500 to-pink-600' },
    { icon: HiOutlineClipboardList, label: 'Closed Jobs', value: myJobs.length - activeJobs, color: 'from-amber-500 to-orange-600' }
  ];

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl font-bold text-dark-900 dark:text-white">Dashboard</h1>
            <p className="text-dark-500 dark:text-dark-400 mt-1">Welcome back, {user?.name} 👋</p>
          </motion.div>
          <Link to="/employer/post-job"
            className="mt-4 sm:mt-0 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-medium shadow-lg shadow-primary-500/30 hover:shadow-xl transition-all">
            <HiOutlinePlus className="w-5 h-5" /> Post New Job
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-dark-800 rounded-2xl p-6 border border-dark-100 dark:border-dark-700"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-2xl font-bold text-dark-900 dark:text-white">{stat.value}</p>
              <p className="text-sm text-dark-500 dark:text-dark-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Recent Jobs */}
        <div className="bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700">
          <div className="flex items-center justify-between p-6 border-b border-dark-100 dark:border-dark-700">
            <h2 className="text-lg font-semibold text-dark-900 dark:text-white">Recent Jobs</h2>
            <Link to="/employer/my-jobs" className="text-sm text-primary-600 dark:text-primary-400 font-medium hover:underline">View All</Link>
          </div>
          <div className="divide-y divide-dark-100 dark:divide-dark-700">
            {loading ? (
              <div className="p-6 space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="skeleton h-12 rounded-lg" />
                ))}
              </div>
            ) : myJobs.length === 0 ? (
              <div className="p-12 text-center">
                <HiOutlineBriefcase className="w-12 h-12 text-dark-300 mx-auto mb-3" />
                <p className="text-dark-500">No jobs posted yet.</p>
                <Link to="/employer/post-job" className="inline-block mt-3 text-primary-600 font-medium hover:underline">Post your first job</Link>
              </div>
            ) : (
              myJobs.slice(0, 5).map(job => (
                <div key={job._id} className="flex items-center justify-between p-4 hover:bg-dark-50 dark:hover:bg-dark-700/50 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-50 dark:bg-primary-900/20 rounded-xl flex items-center justify-center">
                      <HiOutlineBriefcase className="w-5 h-5 text-primary-500" />
                    </div>
                    <div>
                      <Link to={`/employer/jobs/${job._id}/applicants`} className="font-medium text-dark-800 dark:text-white hover:text-primary-500 transition-colors">{job.title}</Link>
                      <p className="text-xs text-dark-400">{job.location} • {new Date(job.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-dark-500"><span className="font-semibold text-dark-800 dark:text-white">{job.applicationsCount || 0}</span> applicants</span>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${job.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 'bg-dark-100 text-dark-500 dark:bg-dark-700 dark:text-dark-400'}`}>{job.status}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
