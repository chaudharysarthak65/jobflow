import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlineLocationMarker, HiOutlineCurrencyDollar, HiOutlineBriefcase, HiOutlineClock, HiOutlineBookmark, HiOutlineArrowLeft, HiOutlineCalendar, HiOutlineAcademicCap, HiOutlineCheckCircle } from 'react-icons/hi';
import { fetchJob } from '../../redux/slices/jobSlice';
import { applyToJob } from '../../redux/slices/applicationSlice';
import { toggleSaveJob } from '../../redux/slices/authSlice';
import toast from 'react-hot-toast';

export default function JobDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentJob: job, loading } = useSelector(state => state.jobs);
  const { isAuthenticated, user, profile } = useSelector(state => state.auth);
  const { loading: applyLoading } = useSelector(state => state.applications);
  const [coverLetter, setCoverLetter] = useState('');
  const [resume, setResume] = useState(null);
  const [showApply, setShowApply] = useState(false);

  useEffect(() => { dispatch(fetchJob(id)); }, [dispatch, id]);

  const handleApply = () => {
    if (!isAuthenticated) return navigate('/login');
    if (user?.role !== 'seeker') return toast.error('Only job seekers can apply');
    const formData = new FormData();
    formData.append('coverLetter', coverLetter);
    if (resume) {
      formData.append('resume', resume);
    }
    dispatch(applyToJob({ jobId: id, formData })).unwrap()
      .then(() => { toast.success('Application submitted!'); setShowApply(false); })
      .catch(err => toast.error(err));
  };

  const handleSave = () => {
    if (!isAuthenticated) return toast.error('Please login first');
    dispatch(toggleSaveJob(id));
    toast.success('Bookmark updated!');
  };

  const isSaved = profile?.savedJobs?.some(j => (j._id || j) === id);

  if (loading || !job) {
    return (
      <div className="min-h-screen bg-dark-50 dark:bg-dark-950 flex items-center justify-center">
        <div className="animate-spin w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Link to="/jobs" className="inline-flex items-center gap-2 text-sm text-dark-500 dark:text-dark-400 hover:text-primary-500 mb-6 transition-colors">
          <HiOutlineArrowLeft className="w-4 h-4" /> Back to Jobs
        </Link>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-dark-800 rounded-3xl p-8 shadow-sm border border-dark-100 dark:border-dark-700">
          {/* Header */}
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/30 dark:to-primary-800/30 rounded-2xl flex items-center justify-center">
                <span className="text-primary-600 dark:text-primary-400 font-bold text-2xl">{job.company?.[0]}</span>
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white">{job.title}</h1>
                <p className="text-dark-500 dark:text-dark-400 mt-1">{job.company} • Posted {new Date(job.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
            {isAuthenticated && (
              <button onClick={handleSave}
                className={`p-3 rounded-xl transition-all ${isSaved ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-500' : 'bg-dark-100 dark:bg-dark-700 text-dark-400 hover:text-primary-500'}`}>
                <HiOutlineBookmark className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-3 mt-6">
            <span className="flex items-center gap-1.5 px-4 py-2 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 rounded-xl text-sm font-medium">
              <HiOutlineBriefcase className="w-4 h-4" /> {job.jobType}
            </span>
            <span className="flex items-center gap-1.5 px-4 py-2 bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-300 rounded-xl text-sm font-medium">
              <HiOutlineAcademicCap className="w-4 h-4" /> {job.experienceLevel}
            </span>
            <span className="flex items-center gap-1.5 px-4 py-2 bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-300 rounded-xl text-sm font-medium">
              <HiOutlineLocationMarker className="w-4 h-4" /> {job.location}
            </span>
            {(job.salary?.min > 0 || job.salary?.max > 0) && (
              <span className="flex items-center gap-1.5 px-4 py-2 bg-success-500/10 text-green-700 dark:text-green-400 rounded-xl text-sm font-medium">
                <HiOutlineCurrencyDollar className="w-4 h-4" /> ${job.salary.min?.toLocaleString()} - ${job.salary.max?.toLocaleString()}
              </span>
            )}
          </div>

          {/* Description */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold text-dark-800 dark:text-white mb-3">Job Description</h2>
            <p className="text-dark-600 dark:text-dark-300 leading-relaxed whitespace-pre-line">{job.description}</p>
          </div>

          {/* Requirements */}
          {job.requirements?.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-semibold text-dark-800 dark:text-white mb-3">Requirements</h2>
              <ul className="space-y-2">
                {job.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-2 text-dark-600 dark:text-dark-300">
                    <HiOutlineCheckCircle className="w-5 h-5 text-primary-500 mt-0.5 shrink-0" /> {req}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Skills */}
          {job.skills?.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-semibold text-dark-800 dark:text-white mb-3">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill, i) => (
                  <span key={i} className="px-3 py-1.5 bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-300 rounded-lg text-sm">{skill}</span>
                ))}
              </div>
            </div>
          )}

          {/* Benefits */}
          {job.benefits?.length > 0 && (
            <div className="mt-8">
              <h2 className="text-lg font-semibold text-dark-800 dark:text-white mb-3">Benefits</h2>
              <ul className="space-y-2">
                {job.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-dark-600 dark:text-dark-300">
                    <HiOutlineCheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" /> {b}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Apply Section */}
          <div className="mt-10 pt-8 border-t border-dark-200 dark:border-dark-700">
            {!showApply ? (
              <div className="flex flex-col sm:flex-row gap-3">
                {user?.role === 'seeker' || !isAuthenticated ? (
                  <button onClick={() => isAuthenticated ? setShowApply(true) : navigate('/login')}
                    className="px-8 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold shadow-lg shadow-primary-500/30 hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                    Apply Now
                  </button>
                ) : null}
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <h3 className="text-lg font-semibold text-dark-800 dark:text-white mb-3">Submit Application</h3>
                <textarea value={coverLetter} onChange={e => setCoverLetter(e.target.value)}
                  rows={4} placeholder="Write a brief cover letter (optional)..."
                  className="w-full px-4 py-3 bg-white dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl text-dark-800 dark:text-dark-100 focus:ring-2 focus:ring-primary-500 outline-none resize-none" />
                
                <div className="mt-4">
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-2">
                    Resume (PDF/Doc)
                  </label>
                  <input 
                    type="file" 
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={e => setResume(e.target.files[0])}
                    className="block w-full text-sm text-dark-500 dark:text-dark-400
                      file:mr-4 file:py-2 file:px-4
                      file:rounded-full file:border-0
                      file:text-sm file:font-semibold
                      file:bg-primary-50 file:text-primary-700
                      hover:file:bg-primary-100
                      dark:file:bg-primary-900/30 dark:file:text-primary-400"
                  />
                </div>

                <div className="flex gap-3 mt-6">
                  <button onClick={handleApply} disabled={applyLoading}
                    className="px-6 py-2.5 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-medium shadow-lg shadow-primary-500/30 disabled:opacity-50 transition-all">
                    {applyLoading ? 'Submitting...' : 'Submit Application'}
                  </button>
                  <button onClick={() => setShowApply(false)}
                    className="px-6 py-2.5 bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-300 rounded-xl font-medium transition-all">
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
