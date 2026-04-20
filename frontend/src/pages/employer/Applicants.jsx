import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlineUser, HiOutlineMail, HiOutlinePhone, HiOutlineDocumentText, HiOutlineChevronDown } from 'react-icons/hi';
import { fetchJobApplicants, updateApplicationStatus } from '../../redux/slices/applicationSlice';
import toast from 'react-hot-toast';

const statuses = ['pending', 'reviewed', 'shortlisted', 'interview', 'offered', 'rejected'];
const statusColors = {
  pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
  reviewed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400',
  shortlisted: 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400',
  interview: 'bg-purple-100 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400',
  offered: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
  rejected: 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
};

export default function Applicants() {
  const { jobId } = useParams();
  const dispatch = useDispatch();
  const { jobApplicants, currentJobInfo, loading } = useSelector(state => state.applications);
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => { dispatch(fetchJobApplicants(jobId)); }, [dispatch, jobId]);

  const handleStatusChange = (appId, newStatus) => {
    dispatch(updateApplicationStatus({ id: appId, status: newStatus })).unwrap()
      .then(() => toast.success(`Status updated to ${newStatus}`))
      .catch(err => toast.error(err));
  };

  const filtered = filterStatus ? jobApplicants.filter(a => a.status === filterStatus) : jobApplicants;

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-dark-900 dark:text-white">Applicants</h1>
          {currentJobInfo && <p className="text-dark-500 dark:text-dark-400 mt-1">For: {currentJobInfo.title} • {filtered.length} applicants</p>}
        </motion.div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button onClick={() => setFilterStatus('')}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${!filterStatus ? 'bg-primary-500 text-white' : 'bg-white dark:bg-dark-800 text-dark-600 dark:text-dark-300 border border-dark-200 dark:border-dark-700'}`}>
            All ({jobApplicants.length})
          </button>
          {statuses.map(s => {
            const count = jobApplicants.filter(a => a.status === s).length;
            return (
              <button key={s} onClick={() => setFilterStatus(s)}
                className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${filterStatus === s ? 'bg-primary-500 text-white' : 'bg-white dark:bg-dark-800 text-dark-600 dark:text-dark-300 border border-dark-200 dark:border-dark-700'}`}>
                {s} ({count})
              </button>
            );
          })}
        </div>

        {/* Applicant Cards */}
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => <div key={i} className="skeleton h-32 rounded-2xl" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-dark-800 rounded-2xl">
            <HiOutlineUser className="w-16 h-16 text-dark-300 mx-auto mb-4" />
            <p className="text-dark-500 text-lg">No applicants found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((app, i) => (
              <motion.div key={app._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white dark:bg-dark-800 rounded-2xl p-6 border border-dark-100 dark:border-dark-700 hover:shadow-md transition-all"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center shrink-0">
                      <span className="text-white text-xl font-bold">{app.applicant?.name?.[0]?.toUpperCase()}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-dark-800 dark:text-white text-lg">{app.applicant?.name}</h3>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-dark-500 dark:text-dark-400 mt-1">
                        <span className="flex items-center gap-1"><HiOutlineMail className="w-4 h-4" /> {app.applicant?.email}</span>
                        {app.applicant?.phone && <span className="flex items-center gap-1"><HiOutlinePhone className="w-4 h-4" /> {app.applicant?.phone}</span>}
                      </div>

                      {app.applicant?.skills?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {app.applicant.skills.slice(0, 5).map((s, j) => (
                            <span key={j} className="px-2 py-0.5 bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-300 rounded text-xs">{s}</span>
                          ))}
                          {app.applicant.skills.length > 5 && <span className="text-xs text-dark-400">+{app.applicant.skills.length - 5} more</span>}
                        </div>
                      )}

                      {app.coverLetter && (
                        <p className="text-sm text-dark-500 dark:text-dark-400 mt-3 line-clamp-2">"{app.coverLetter}"</p>
                      )}

                      <div className="flex items-center gap-3 mt-3">
                        {(app.resume || app.applicant?.resume) && (
                          <a href={app.resume || app.applicant.resume} target="_blank" rel="noreferrer"
                            className="inline-flex items-center gap-1 text-sm text-primary-600 dark:text-primary-400 font-medium hover:underline">
                            <HiOutlineDocumentText className="w-4 h-4" /> Resume
                          </a>
                        )}
                        <span className="text-xs text-dark-400">Applied {new Date(app.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Status Dropdown */}
                  <div className="flex items-center gap-3 lg:self-start">
                    <div className="relative">
                      <select value={app.status} onChange={e => handleStatusChange(app._id, e.target.value)}
                        className={`appearance-none px-4 py-2 pr-8 rounded-xl text-sm font-medium capitalize cursor-pointer outline-none ${statusColors[app.status]}`}>
                        {statuses.map(s => <option key={s} value={s} className="bg-white dark:bg-dark-800 text-dark-800 dark:text-dark-100">{s}</option>)}
                      </select>
                      <HiOutlineChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
