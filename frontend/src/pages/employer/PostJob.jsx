import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { createJob } from '../../redux/slices/jobSlice';
import toast from 'react-hot-toast';

const categories = ['Technology', 'Marketing', 'Design', 'Sales', 'Finance', 'Healthcare', 'Education', 'Engineering', 'Management', 'Other'];
const experienceLevels = ['Entry', 'Mid', 'Senior', 'Lead', 'Executive'];
const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'];

export default function PostJob() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(state => state.auth);
  const [form, setForm] = useState({
    title: '', description: '', company: user?.company || '', location: '',
    salaryMin: '', salaryMax: '', category: 'Technology', jobType: 'Full-time',
    experienceLevel: 'Entry', requirements: '', skills: '', benefits: ''
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.company || !form.location) {
      return toast.error('Please fill all required fields');
    }

    const jobData = {
      ...form,
      salary: { min: Number(form.salaryMin) || 0, max: Number(form.salaryMax) || 0 },
      requirements: form.requirements.split('\n').filter(Boolean),
      skills: form.skills.split(',').map(s => s.trim()).filter(Boolean),
      benefits: form.benefits.split('\n').filter(Boolean)
    };
    delete jobData.salaryMin;
    delete jobData.salaryMax;

    dispatch(createJob(jobData)).unwrap()
      .then(() => { toast.success('Job posted successfully!'); navigate('/employer/my-jobs'); })
      .catch(err => toast.error(err));
  };

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-dark-900 dark:text-white mb-2">Post a New Job</h1>
          <p className="text-dark-500 dark:text-dark-400 mb-8">Fill in the details to create a new job listing</p>

          <form onSubmit={handleSubmit} className="bg-white dark:bg-dark-800 rounded-3xl p-8 border border-dark-100 dark:border-dark-700 space-y-6">
            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Job Title *</label>
              <input type="text" name="title" value={form.title} onChange={handleChange}
                placeholder="e.g. Senior React Developer"
                className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Company *</label>
                <input type="text" name="company" value={form.company} onChange={handleChange}
                  className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Location *</label>
                <input type="text" name="location" value={form.location} onChange={handleChange}
                  placeholder="e.g. San Francisco, CA"
                  className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Category</label>
                <select name="category" value={form.category} onChange={handleChange}
                  className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100">
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Job Type</label>
                <select name="jobType" value={form.jobType} onChange={handleChange}
                  className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100">
                  {jobTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Experience Level</label>
                <select name="experienceLevel" value={form.experienceLevel} onChange={handleChange}
                  className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100">
                  {experienceLevels.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Salary Min ($)</label>
                <input type="number" name="salaryMin" value={form.salaryMin} onChange={handleChange}
                  placeholder="50000"
                  className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Salary Max ($)</label>
                <input type="number" name="salaryMax" value={form.salaryMax} onChange={handleChange}
                  placeholder="120000"
                  className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Description *</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={5}
                placeholder="Describe the job role, responsibilities, and what makes it great..."
                className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 resize-none text-dark-800 dark:text-dark-100" />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Requirements (one per line)</label>
              <textarea name="requirements" value={form.requirements} onChange={handleChange} rows={4}
                placeholder="3+ years of experience in React&#10;Strong understanding of JavaScript/TypeScript&#10;Experience with REST APIs"
                className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 resize-none text-dark-800 dark:text-dark-100" />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Skills (comma separated)</label>
              <input type="text" name="skills" value={form.skills} onChange={handleChange}
                placeholder="React, Node.js, TypeScript, MongoDB"
                className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100" />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Benefits (one per line)</label>
              <textarea name="benefits" value={form.benefits} onChange={handleChange} rows={3}
                placeholder="Health insurance&#10;Remote work options&#10;401k matching"
                className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 resize-none text-dark-800 dark:text-dark-100" />
            </div>

            <button type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold text-lg shadow-lg shadow-primary-500/30 hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
              Publish Job
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
