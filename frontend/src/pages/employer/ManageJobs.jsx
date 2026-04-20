import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineTrash, HiOutlinePencil, HiOutlineEye, HiOutlineUsers, HiOutlinePlus } from 'react-icons/hi';
import { fetchMyJobs, deleteJob } from '../../redux/slices/jobSlice';
import toast from 'react-hot-toast';

export default function ManageJobs() {
  const dispatch = useDispatch();
  const { myJobs, loading } = useSelector(state => state.jobs);

  useEffect(() => {
    dispatch(fetchMyJobs()).unwrap().catch(err => toast.error(err || 'Failed to load jobs'));
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      dispatch(deleteJob(id)).unwrap()
        .then(() => toast.success('Job deleted'))
        .catch(err => toast.error(err));
    }
  };

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl font-bold text-dark-900 dark:text-white">My Jobs</h1>
            <p className="text-dark-500 dark:text-dark-400 mt-1">{myJobs.length} jobs posted</p>
          </motion.div>
          <Link to="/employer/post-job" className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-all">
            <HiOutlinePlus className="w-5 h-5" /> New Job
          </Link>
        </div>

        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => <div key={i} className="skeleton h-20 rounded-2xl" />)}
          </div>
        ) : myJobs.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-dark-800 rounded-2xl">
            <p className="text-dark-500 text-lg">No jobs posted yet</p>
            <Link to="/employer/post-job" className="inline-block mt-3 text-primary-600 font-medium hover:underline">Post your first job →</Link>
          </div>
        ) : (
          <div className="bg-white dark:bg-dark-800 rounded-2xl border border-dark-100 dark:border-dark-700 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-dark-100 dark:border-dark-700 bg-dark-50 dark:bg-dark-900">
                    <th className="text-left px-6 py-4 text-xs font-semibold text-dark-500 uppercase tracking-wider">Job</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-dark-500 uppercase tracking-wider">Type</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-dark-500 uppercase tracking-wider">Applicants</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-dark-500 uppercase tracking-wider">Status</th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-dark-500 uppercase tracking-wider">Date</th>
                    <th className="text-right px-6 py-4 text-xs font-semibold text-dark-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-100 dark:divide-dark-700">
                  {myJobs.map((job, i) => (
                    <motion.tr key={job._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="hover:bg-dark-50 dark:hover:bg-dark-700/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-dark-800 dark:text-white">{job.title}</p>
                          <p className="text-xs text-dark-400">{job.location}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300">{job.jobType}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-dark-800 dark:text-white">{job.applicationsCount || 0}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                          job.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' :
                          job.status === 'closed' ? 'bg-dark-100 text-dark-500 dark:bg-dark-700 dark:text-dark-400' :
                          'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400'
                        }`}>{job.status}</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-dark-500">{new Date(job.createdAt).toLocaleDateString()}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <Link to={`/jobs/${job._id}`} className="p-2 text-dark-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-all" title="View">
                            <HiOutlineEye className="w-4 h-4" />
                          </Link>
                          <Link to={`/employer/jobs/${job._id}/applicants`} className="p-2 text-dark-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-all" title="Applicants">
                            <HiOutlineUsers className="w-4 h-4" />
                          </Link>
                          <button onClick={() => handleDelete(job._id)} className="p-2 text-dark-400 hover:text-danger-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all" title="Delete">
                            <HiOutlineTrash className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
