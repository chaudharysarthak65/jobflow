import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineBriefcase, HiOutlineSearch, HiOutlineUserGroup, HiOutlineLightningBolt, HiOutlineShieldCheck, HiOutlineChartBar } from 'react-icons/hi';
import { useSelector } from 'react-redux';

export default function Home() {
  const { isAuthenticated, user } = useSelector(state => state.auth);

  const features = [
    { icon: HiOutlineSearch, title: 'Smart Search', desc: 'Find jobs with powerful filters by location, salary, experience, and category.' },
    { icon: HiOutlineBriefcase, title: 'Easy Apply', desc: 'One-click applications with your uploaded resume and instant tracking.' },
    { icon: HiOutlineUserGroup, title: 'ATS Dashboard', desc: 'Employers get a full applicant tracking system to manage candidates.' },
    { icon: HiOutlineLightningBolt, title: 'Real-time Alerts', desc: 'Get instant notifications when employers view or update your application.' },
    { icon: HiOutlineShieldCheck, title: 'Secure & Private', desc: 'JWT authentication, encrypted passwords, and role-based access control.' },
    { icon: HiOutlineChartBar, title: 'Analytics', desc: 'Track your application stats, saved jobs, and interview pipeline.' }
  ];

  const stats = [
    { value: '10K+', label: 'Active Jobs' },
    { value: '5K+', label: 'Companies' },
    { value: '50K+', label: 'Job Seekers' },
    { value: '95%', label: 'Success Rate' }
  ];

  return (
    <div className="gradient-mesh min-h-screen">
      {/* Hero */}
      <section className="relative pt-20 pb-32 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 mb-6">
              🚀 The Modern Job Portal
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-dark-900 dark:text-white leading-tight">
              Find Your <span className="bg-gradient-to-r from-primary-500 to-accent-500 bg-clip-text text-transparent">Dream Job</span>
              <br />Today
            </h1>
            <p className="mt-6 text-lg md:text-xl text-dark-500 dark:text-dark-400 max-w-2xl mx-auto leading-relaxed">
              Connect with top employers, apply with one click, and track your applications in real-time. Your next career move starts here.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/jobs"
              className="px-8 py-3.5 bg-gradient-to-r from-primary-600 to-primary-500 text-white rounded-2xl font-semibold text-lg shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 transform hover:-translate-y-0.5 transition-all">
              Browse Jobs
            </Link>
            {!isAuthenticated && (
              <Link to="/register"
                className="px-8 py-3.5 bg-white dark:bg-dark-800 text-dark-700 dark:text-dark-200 rounded-2xl font-semibold text-lg border border-dark-200 dark:border-dark-700 hover:border-primary-300 dark:hover:border-primary-600 transform hover:-translate-y-0.5 transition-all">
                Get Started Free
              </Link>
            )}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
          >
            {stats.map((stat, i) => (
              <div key={i} className="glass-light rounded-2xl p-5">
                <div className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">{stat.value}</div>
                <div className="text-sm text-dark-500 dark:text-dark-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Background Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-400/20 rounded-full blur-3xl float-animation" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-400/15 rounded-full blur-3xl float-animation" style={{ animationDelay: '1.5s' }} />
      </section>

      {/* Features */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-dark-900 dark:text-white">Why Choose <span className="text-primary-500">JobFlow</span></h2>
            <p className="mt-4 text-dark-500 dark:text-dark-400 max-w-xl mx-auto">Everything you need to land your dream job or hire the best talent.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-light rounded-2xl p-6 hover:shadow-lg hover:shadow-primary-500/10 transform hover:-translate-y-1 transition-all group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feat.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-dark-800 dark:text-white">{feat.title}</h3>
                <p className="mt-2 text-sm text-dark-500 dark:text-dark-400 leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary-600 to-accent-500 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden"
          >
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Get Started?</h2>
            <p className="mt-4 text-lg text-white/80 max-w-lg mx-auto">Join thousands of professionals finding their next opportunity on JobFlow.</p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/register" className="px-8 py-3.5 bg-white text-primary-600 rounded-2xl font-semibold hover:bg-white/90 transition-all">
                Sign Up Now
              </Link>
              <Link to="/jobs" className="px-8 py-3.5 bg-white/20 text-white rounded-2xl font-semibold hover:bg-white/30 backdrop-blur-sm transition-all">
                Explore Jobs
              </Link>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
