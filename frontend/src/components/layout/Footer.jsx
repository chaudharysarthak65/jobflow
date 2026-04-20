import { Link } from 'react-router-dom';
import { HiOutlineBriefcase } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-dark-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <HiOutlineBriefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">JobFlow</span>
            </Link>
            <p className="text-sm text-dark-400 leading-relaxed">
              Find your dream job or the perfect candidate. Modern job portal connecting talent with opportunity.
            </p>
          </div>

          {/* For Job Seekers */}
          <div>
            <h4 className="font-semibold text-white mb-4">For Job Seekers</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/jobs" className="hover:text-primary-400 transition-colors">Browse Jobs</Link></li>
              <li><Link to="/register" className="hover:text-primary-400 transition-colors">Create Account</Link></li>
              <li><Link to="/profile" className="hover:text-primary-400 transition-colors">Upload Resume</Link></li>
            </ul>
          </div>

          {/* For Employers */}
          <div>
            <h4 className="font-semibold text-white mb-4">For Employers</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/employer/post-job" className="hover:text-primary-400 transition-colors">Post a Job</Link></li>
              <li><Link to="/employer/dashboard" className="hover:text-primary-400 transition-colors">Employer Dashboard</Link></li>
              <li><Link to="/register" className="hover:text-primary-400 transition-colors">Register as Employer</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold text-white mb-4">Connect</h4>
            <div className="flex space-x-3">
              <a href="#" className="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center hover:bg-primary-600 transition-all">
                <FaGithub className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center hover:bg-primary-600 transition-all">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center hover:bg-primary-600 transition-all">
                <FaTwitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-dark-800 mt-10 pt-6 text-center text-sm text-dark-500">
          <p>&copy; {new Date().getFullYear()} JobFlow. Built with MERN Stack.</p>
        </div>
      </div>
    </footer>
  );
}
