import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiOutlineBriefcase, HiOutlineClock, HiOutlineCheckCircle, HiOutlineXCircle } from 'react-icons/hi';
import { fetchMyApplications } from '../../redux/slices/applicationSlice';
import Skeleton from '../../components/ui/Skeleton';

const statusConfig = {
  pending: { label: 'Pending', class: 'status-pending', icon: HiOutlineClock },
  reviewed: { label: 'Reviewed', class: 'status-reviewed', icon: HiOutlineBriefcase },
  shortlisted: { label: 'Shortlisted', class: 'status-shortlisted', icon: HiOutlineCheckCircle },
  interview: { label: 'Interview', class: 'status-interview', icon: HiOutlineBriefcase },
  offered: { label: 'Offered', class: 'status-offered', icon: HiOutlineCheckCircle },
  rejected: { label: 'Rejected', class: 'status-rejected', icon: HiOutlineXCircle }
};

export default function MyApplications() {
  const dispatch = useDispatch();
  const { myApplications, loading } = useSelector(state => state.applications);

  useEffect(() => { dispatch(fetchMyApplications()); }, [dispatch]);

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-dark-900 dark:text-white mb-2">My Applications</h1>
          <p className="text-dark-500 dark:text-dark-400 mb-8">Track the status of your job applications</p>
        </motion.div>

        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white dark:bg-dark-800 rounded-2xl p-6">
                <div className="skeleton h-5 w-1/3 rounded-lg mb-3" />
                <div className="skeleton h-4 w-1/4 rounded-lg mb-2" />
                <div className="skeleton h-4 w-1/5 rounded-lg" />
              </div>
            ))}
          </div>
        ) : myApplications.length === 0 ? (
          <div className="text-center py-20">
            <HiOutlineBriefcase className="w-16 h-16 text-dark-300 dark:text-dark-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-dark-600 dark:text-dark-400">No applications yet</h3>
            <p className="text-dark-400 mt-2 mb-6">Start applying to jobs to track them here</p>
            <Link to="/jobs" className="px-6 py-2.5 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-all">
              Browse Jobs
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {myApplications.map((app, i) => {
              const statusKey = app.status ? app.status.toLowerCase() : 'pending';
              const config = statusConfig[statusKey] || statusConfig.pending;
              const StatusIcon = config.icon || HiOutlineClock;
              return (
                <motion.div key={app._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white dark:bg-dark-800 rounded-2xl p-6 border border-dark-100 dark:border-dark-700 hover:shadow-md transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/30 dark:to-primary-800/30 rounded-xl flex items-center justify-center shrink-0">
                        <span className="text-primary-600 dark:text-primary-400 font-bold">{app.job?.company?.[0]}</span>
                      </div>
                      <div>
                        <Link to={`/jobs/${app.job?._id}`} className="font-semibold text-dark-800 dark:text-white hover:text-primary-500 transition-colors">
                          {app.job?.title}
                        </Link>
                        <p className="text-sm text-dark-500 dark:text-dark-400">{app.job?.company} • {app.job?.location}</p>
                        <p className="text-xs text-dark-400 mt-1">Applied {new Date(app.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${config.class}`}>
                      <StatusIcon className="w-4 h-4" /> {config.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
