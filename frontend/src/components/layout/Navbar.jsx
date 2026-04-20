import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineBriefcase, HiOutlineBell, HiOutlineMenu, HiOutlineX, HiOutlineSun, HiOutlineMoon, HiOutlineUser, HiOutlineLogout, HiOutlineChevronDown } from 'react-icons/hi';
import useDarkMode from '../../hooks/useDarkMode';
import { logout } from '../../redux/slices/authSlice';

export default function Navbar() {
  const [dark, setDark] = useDarkMode();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { isAuthenticated, user, notifications } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const navLinks = isAuthenticated ? (
    user?.role === 'employer' ? [
      { to: '/employer/dashboard', label: 'Dashboard' },
      { to: '/employer/post-job', label: 'Post Job' },
      { to: '/employer/my-jobs', label: 'My Jobs' }
    ] : user?.role === 'admin' ? [
      { to: '/jobs', label: 'Browse Jobs' },
      { to: '/admin', label: 'Admin Panel' }
    ] : [
      { to: '/jobs', label: 'Browse Jobs' },
      { to: '/my-applications', label: 'My Applications' },
      { to: '/profile', label: 'Profile' }
    ]
  ) : [
    { to: '/jobs', label: 'Browse Jobs' },
    { to: '/login', label: 'Sign In' },
    { to: '/register', label: 'Sign Up' }
  ];

  return (
    <nav className="sticky top-0 z-50 glass-light shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform">
              <HiOutlineBriefcase className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
              JobFlow
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to}
                className="px-4 py-2 rounded-xl text-sm font-medium text-dark-600 dark:text-dark-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all">
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-2">
            {/* Dark Mode Toggle */}
            <button onClick={() => setDark(!dark)}
              className="p-2 rounded-xl text-dark-500 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800 transition-all">
              {dark ? <HiOutlineSun className="w-5 h-5" /> : <HiOutlineMoon className="w-5 h-5" />}
            </button>

            {/* Notifications */}
            {isAuthenticated && (
              <Link to="/notifications" className="p-2 rounded-xl text-dark-500 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800 transition-all relative">
                <HiOutlineBell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-accent-500 text-white text-xs rounded-full flex items-center justify-center">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Link>
            )}

            {/* Profile Dropdown */}
            {isAuthenticated && (
              <div className="relative">
                <button onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center space-x-2 p-2 rounded-xl hover:bg-dark-100 dark:hover:bg-dark-800 transition-all">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">{user?.name?.[0]?.toUpperCase()}</span>
                  </div>
                  <HiOutlineChevronDown className="w-4 h-4 text-dark-400" />
                </button>
                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-56 glass-light dark:bg-dark-800 rounded-2xl shadow-xl border border-dark-200 dark:border-dark-700 overflow-hidden"
                    >
                      <div className="p-4 border-b border-dark-200 dark:border-dark-700">
                        <p className="font-semibold text-sm text-dark-800 dark:text-dark-100">{user?.name}</p>
                        <p className="text-xs text-dark-400 mt-0.5">{user?.email}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 capitalize">{user?.role}</span>
                      </div>
                      <div className="p-2">
                        <Link to="/profile" onClick={() => setProfileOpen(false)}
                          className="flex items-center space-x-2 px-3 py-2 rounded-xl text-sm text-dark-600 dark:text-dark-300 hover:bg-dark-100 dark:hover:bg-dark-700 transition-all">
                          <HiOutlineUser className="w-4 h-4" /> <span>Profile</span>
                        </Link>
                        <button onClick={handleLogout}
                          className="w-full flex items-center space-x-2 px-3 py-2 rounded-xl text-sm text-danger-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all">
                          <HiOutlineLogout className="w-4 h-4" /> <span>Sign Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl text-dark-500 hover:bg-dark-100 dark:hover:bg-dark-800">
              {mobileOpen ? <HiOutlineX className="w-5 h-5" /> : <HiOutlineMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-dark-200 dark:border-dark-700"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map(link => (
                <Link key={link.to} to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-medium text-dark-600 dark:text-dark-300 hover:bg-primary-50 dark:hover:bg-primary-900/20">
                  {link.label}
                </Link>
              ))}
              {isAuthenticated && (
                <button onClick={handleLogout}
                  className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-danger-500 hover:bg-red-50 dark:hover:bg-red-900/20">
                  Sign Out
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
