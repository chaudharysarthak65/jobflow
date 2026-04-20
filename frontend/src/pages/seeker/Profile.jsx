import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlineUser, HiOutlineMail, HiOutlinePhone, HiOutlineDocumentText, HiOutlinePencil, HiOutlineBookmark } from 'react-icons/hi';
import { getProfile, updateProfile } from '../../redux/slices/authSlice';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Profile() {
  const dispatch = useDispatch();
  const { user, profile, loading } = useSelector(state => state.auth);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', bio: '', skills: '', experience: '', education: '', company: '', companyDescription: '', companyWebsite: '' });
  const [resumeFile, setResumeFile] = useState(null);

  useEffect(() => { dispatch(getProfile()); }, [dispatch]);

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name || '',
        phone: profile.phone || '',
        bio: profile.bio || '',
        skills: profile.skills?.join(', ') || '',
        experience: profile.experience || '',
        education: profile.education || '',
        company: profile.company || '',
        companyDescription: profile.companyDescription || '',
        companyWebsite: profile.companyWebsite || ''
      });
    }
  }, [profile]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (key === 'skills') {
        const skillsArray = value.split(',').map(s => s.trim()).filter(Boolean);
        skillsArray.forEach(s => formData.append('skills[]', s));
      } else {
        formData.append(key, value);
      }
    });
    if (resumeFile) formData.append('resume', resumeFile);

    dispatch(updateProfile(formData)).unwrap()
      .then(() => { toast.success('Profile updated!'); setEditing(false); })
      .catch(err => toast.error(err));
  };

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Profile Header */}
          <div className="bg-gradient-to-br from-primary-600 to-accent-500 rounded-3xl p-8 text-white relative overflow-hidden mb-6">
            <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-4xl font-bold">{user?.name?.[0]?.toUpperCase()}</span>
              </div>
              <div className="text-center sm:text-left">
                <h1 className="text-3xl font-bold">{profile?.name || user?.name}</h1>
                <p className="text-white/80 mt-1">{profile?.email || user?.email}</p>
                <span className="inline-block mt-2 px-3 py-1 bg-white/20 rounded-full text-sm capitalize">{user?.role}</span>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          </div>

          {/* Actions */}
          <div className="flex gap-3 mb-6">
            <button onClick={() => setEditing(!editing)}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-all">
              <HiOutlinePencil className="w-4 h-4" /> {editing ? 'Cancel Edit' : 'Edit Profile'}
            </button>
            {user?.role === 'seeker' && (
              <Link to="/my-applications" className="flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-dark-800 border border-dark-200 dark:border-dark-700 text-dark-700 dark:text-dark-300 rounded-xl font-medium hover:border-primary-400 transition-all">
                <HiOutlineBookmark className="w-4 h-4" /> My Applications
              </Link>
            )}
          </div>

          {/* Profile Content */}
          <div className="bg-white dark:bg-dark-800 rounded-3xl p-8 border border-dark-100 dark:border-dark-700">
            {editing ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Full Name</label>
                    <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Phone</label>
                    <input type="text" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Bio</label>
                  <textarea value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} rows={3}
                    className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 resize-none text-dark-800 dark:text-dark-100" />
                </div>

                {user?.role === 'seeker' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Skills (comma separated)</label>
                      <input type="text" value={form.skills} onChange={e => setForm({ ...form, skills: e.target.value })}
                        placeholder="React, Node.js, Python..."
                        className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Experience</label>
                        <input type="text" value={form.experience} onChange={e => setForm({ ...form, experience: e.target.value })}
                          className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Education</label>
                        <input type="text" value={form.education} onChange={e => setForm({ ...form, education: e.target.value })}
                          className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Resume (PDF)</label>
                      <input type="file" accept=".pdf,.doc,.docx" onChange={e => setResumeFile(e.target.files[0])}
                        className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl text-dark-800 dark:text-dark-100" />
                      {profile?.resume && <p className="text-xs text-dark-400 mt-1">Current: {profile.resume}</p>}
                    </div>
                  </>
                )}

                {user?.role === 'employer' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Company Name</label>
                      <input type="text" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })}
                        className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Company Description</label>
                      <textarea value={form.companyDescription} onChange={e => setForm({ ...form, companyDescription: e.target.value })} rows={3}
                        className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 resize-none text-dark-800 dark:text-dark-100" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">Company Website</label>
                      <input type="text" value={form.companyWebsite} onChange={e => setForm({ ...form, companyWebsite: e.target.value })}
                        className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-dark-800 dark:text-dark-100" />
                    </div>
                  </>
                )}

                <button type="submit" disabled={loading}
                  className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-xl font-semibold shadow-lg shadow-primary-500/30 disabled:opacity-50 transition-all">
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <InfoItem icon={HiOutlineUser} label="Name" value={profile?.name} />
                  <InfoItem icon={HiOutlineMail} label="Email" value={profile?.email} />
                  <InfoItem icon={HiOutlinePhone} label="Phone" value={profile?.phone || 'Not set'} />
                  {user?.role === 'employer' && <InfoItem icon={HiOutlineUser} label="Company" value={profile?.company || 'Not set'} />}
                </div>
                {profile?.bio && (
                  <div>
                    <h3 className="text-sm font-medium text-dark-500 dark:text-dark-400 mb-1">Bio</h3>
                    <p className="text-dark-700 dark:text-dark-200">{profile.bio}</p>
                  </div>
                )}
                {profile?.skills?.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-dark-500 dark:text-dark-400 mb-2">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map((s, i) => (
                        <span key={i} className="px-3 py-1.5 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 rounded-lg text-sm">{s}</span>
                      ))}
                    </div>
                  </div>
                )}
                {profile?.resume && (
                  <div className="flex items-center gap-2">
                    <HiOutlineDocumentText className="w-5 h-5 text-primary-500" />
                    <a href={profile.resume} target="_blank" rel="noreferrer" className="text-primary-600 hover:underline text-sm font-medium">View Resume</a>
                  </div>
                )}

                {/* Saved Jobs */}
                {profile?.savedJobs?.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-dark-800 dark:text-white mb-3">Saved Jobs</h3>
                    <div className="space-y-3">
                      {profile.savedJobs.map(job => (
                        <Link key={job._id} to={`/jobs/${job._id}`}
                          className="block p-4 bg-dark-50 dark:bg-dark-900 rounded-xl hover:bg-dark-100 dark:hover:bg-dark-700 transition-all">
                          <h4 className="font-medium text-dark-800 dark:text-white">{job.title}</h4>
                          <p className="text-sm text-dark-500 dark:text-dark-400">{job.company} • {job.location}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-primary-50 dark:bg-primary-900/20 rounded-xl flex items-center justify-center">
        <Icon className="w-5 h-5 text-primary-500" />
      </div>
      <div>
        <p className="text-xs text-dark-400">{label}</p>
        <p className="font-medium text-dark-800 dark:text-white">{value || 'Not set'}</p>
      </div>
    </div>
  );
}
