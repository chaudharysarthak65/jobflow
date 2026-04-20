import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlineSearch, HiOutlineLocationMarker, HiOutlineCurrencyDollar, HiOutlineBriefcase, HiOutlineClock, HiOutlineBookmark, HiOutlineFilter, HiOutlineX } from 'react-icons/hi';
import { fetchJobs } from '../../redux/slices/jobSlice';
import { toggleSaveJob } from '../../redux/slices/authSlice';
import useDebounce from '../../hooks/useDebounce';
import Skeleton from '../../components/ui/Skeleton';
import toast from 'react-hot-toast';

const categories = ['Technology', 'Marketing', 'Design', 'Sales', 'Finance', 'Healthcare', 'Education', 'Engineering', 'Management', 'Other'];
const experienceLevels = ['Entry', 'Mid', 'Senior', 'Lead', 'Executive'];
const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'];

export default function Jobs() {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ category: '', experienceLevel: '', jobType: '', location: '', salaryMin: '' });
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const debouncedSearch = useDebounce(search, 400);
  const dispatch = useDispatch();
  const { jobs, pagination, loading } = useSelector(state => state.jobs);
  const { isAuthenticated, profile } = useSelector(state => state.auth);

  useEffect(() => {
    const params = { page, limit: 12 };
    if (debouncedSearch) params.search = debouncedSearch;
    if (filters.category) params.category = filters.category;
    if (filters.experienceLevel) params.experienceLevel = filters.experienceLevel;
    if (filters.jobType) params.jobType = filters.jobType;
    if (filters.location) params.location = filters.location;
    if (filters.salaryMin) params.salaryMin = filters.salaryMin;
    dispatch(fetchJobs(params));
  }, [dispatch, page, debouncedSearch, filters]);

  const handleSave = (jobId) => {
    if (!isAuthenticated) return toast.error('Please login to save jobs');
    dispatch(toggleSaveJob(jobId));
    toast.success('Job bookmark updated!');
  };

  const isSaved = (jobId) => profile?.savedJobs?.some(j => (j._id || j) === jobId);

  const clearFilters = () => {
    setFilters({ category: '', experienceLevel: '', jobType: '', location: '', salaryMin: '' });
    setSearch('');
  };

  const activeFilterCount = Object.values(filters).filter(Boolean).length + (search ? 1 : 0);

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-dark-900 dark:text-white">Find Your Perfect Job</h1>
          <p className="mt-2 text-dark-500 dark:text-dark-400">
            {pagination ? `${pagination.total} jobs available` : 'Loading jobs...'}
          </p>
        </motion.div>

        {/* Search & Filter Bar */}
        <div className="glass-light rounded-2xl p-4 mb-8 shadow-sm">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <HiOutlineSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
              <input type="text" value={search} onChange={e => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 rounded-xl text-dark-800 dark:text-dark-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                placeholder="Search jobs by title, company, or keywords..." />
            </div>
            <button onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-center gap-2 px-5 py-3 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 rounded-xl font-medium hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-all">
              <HiOutlineFilter className="w-5 h-5" />
              Filters {activeFilterCount > 0 && <span className="w-5 h-5 bg-primary-500 text-white text-xs rounded-full flex items-center justify-center">{activeFilterCount}</span>}
            </button>
          </div>

          {/* Expandable Filters */}
          {showFilters && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              className="mt-4 pt-4 border-t border-dark-200 dark:border-dark-700 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <select value={filters.category} onChange={e => setFilters({ ...filters, category: e.target.value })}
                className="px-4 py-2.5 bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 rounded-xl text-sm text-dark-700 dark:text-dark-300 outline-none focus:ring-2 focus:ring-primary-500">
                <option value="">All Categories</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={filters.experienceLevel} onChange={e => setFilters({ ...filters, experienceLevel: e.target.value })}
                className="px-4 py-2.5 bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 rounded-xl text-sm text-dark-700 dark:text-dark-300 outline-none focus:ring-2 focus:ring-primary-500">
                <option value="">All Levels</option>
                {experienceLevels.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
              <select value={filters.jobType} onChange={e => setFilters({ ...filters, jobType: e.target.value })}
                className="px-4 py-2.5 bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 rounded-xl text-sm text-dark-700 dark:text-dark-300 outline-none focus:ring-2 focus:ring-primary-500">
                <option value="">All Types</option>
                {jobTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <select value={filters.salaryMin} onChange={e => setFilters({ ...filters, salaryMin: e.target.value })}
                className="px-4 py-2.5 bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 rounded-xl text-sm text-dark-700 dark:text-dark-300 outline-none focus:ring-2 focus:ring-primary-500">
                <option value="">Any Salary</option>
                <option value="50000">$50,000+</option>
                <option value="80000">$80,000+</option>
                <option value="120000">$120,000+</option>
                <option value="150000">$150,000+</option>
              </select>
              <div className="flex gap-2">
                <input type="text" value={filters.location} onChange={e => setFilters({ ...filters, location: e.target.value })}
                  placeholder="Location..."
                  className="flex-1 px-4 py-2.5 bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 rounded-xl text-sm text-dark-700 dark:text-dark-300 outline-none focus:ring-2 focus:ring-primary-500" />
                {activeFilterCount > 0 && (
                  <button onClick={clearFilters} className="px-3 py-2.5 text-dark-400 hover:text-danger-500 transition-colors">
                    <HiOutlineX className="w-5 h-5" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </div>

        {/* Job Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Skeleton type="card" count={6} />
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-20">
            <HiOutlineBriefcase className="w-16 h-16 text-dark-300 dark:text-dark-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-dark-600 dark:text-dark-400">No jobs found</h3>
            <p className="text-dark-400 mt-2">Try adjusting your search or filters</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job, i) => (
                <motion.div key={job._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white dark:bg-dark-800 rounded-2xl p-6 border border-dark-100 dark:border-dark-700 hover:shadow-lg hover:shadow-primary-500/5 transform hover:-translate-y-1 transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900/30 dark:to-primary-800/30 rounded-xl flex items-center justify-center">
                        <span className="text-primary-600 dark:text-primary-400 font-bold text-lg">{job.company?.[0]}</span>
                      </div>
                      <div>
                        <h4 className="text-xs text-dark-500 dark:text-dark-400">{job.company}</h4>
                        <p className="text-xs text-dark-400">{new Date(job.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    {isAuthenticated && (
                      <button onClick={() => handleSave(job._id)}
                        className={`p-2 rounded-lg transition-all ${isSaved(job._id) ? 'text-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'text-dark-400 hover:text-primary-500 hover:bg-dark-100 dark:hover:bg-dark-700'}`}>
                        <HiOutlineBookmark className="w-5 h-5" />
                      </button>
                    )}
                  </div>

                  <Link to={`/jobs/${job._id}`}>
                    <h3 className="text-lg font-semibold text-dark-800 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
                      {job.title}
                    </h3>
                  </Link>

                  <div className="mt-3 space-y-2 text-sm text-dark-500 dark:text-dark-400">
                    <div className="flex items-center gap-2">
                      <HiOutlineLocationMarker className="w-4 h-4 shrink-0" />
                      <span className="truncate">{job.location}</span>
                    </div>
                    {(job.salary?.min > 0 || job.salary?.max > 0) && (
                      <div className="flex items-center gap-2">
                        <HiOutlineCurrencyDollar className="w-4 h-4 shrink-0" />
                        <span>${job.salary.min?.toLocaleString()} - ${job.salary.max?.toLocaleString()}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300">{job.jobType}</span>
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-300">{job.experienceLevel}</span>
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-accent-500/10 text-accent-600 dark:text-accent-400">{job.category}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            {pagination && pagination.pages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                  className="px-4 py-2 rounded-xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 text-sm font-medium disabled:opacity-50 hover:border-primary-400 transition-all">
                  Previous
                </button>
                {Array.from({ length: Math.min(5, pagination.pages) }, (_, i) => {
                  const p = i + 1;
                  return (
                    <button key={p} onClick={() => setPage(p)}
                      className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${page === p ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30' : 'bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 hover:border-primary-400'}`}>
                      {p}
                    </button>
                  );
                })}
                <button onClick={() => setPage(p => Math.min(pagination.pages, p + 1))} disabled={page === pagination.pages}
                  className="px-4 py-2 rounded-xl bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 text-sm font-medium disabled:opacity-50 hover:border-primary-400 transition-all">
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
