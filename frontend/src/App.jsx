import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import store from './redux/store';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Jobs from './pages/jobs/Jobs';
import JobDetails from './pages/jobs/JobDetails';
import Profile from './pages/seeker/Profile';
import MyApplications from './pages/seeker/MyApplications';
import EmployerDashboard from './pages/employer/EmployerDashboard';
import PostJob from './pages/employer/PostJob';
import ManageJobs from './pages/employer/ManageJobs';
import Applicants from './pages/employer/Applicants';
import AdminPanel from './pages/admin/AdminPanel';
import Notifications from './pages/Notifications';

export default function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="min-h-screen flex flex-col bg-white dark:bg-dark-950 text-dark-800 dark:text-dark-100 transition-colors">
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* Public */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/jobs/:id" element={<JobDetails />} />

              {/* Seeker */}
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/my-applications" element={<ProtectedRoute roles={['seeker']}><MyApplications /></ProtectedRoute>} />
              <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />

              {/* Employer */}
              <Route path="/employer/dashboard" element={<ProtectedRoute roles={['employer']}><EmployerDashboard /></ProtectedRoute>} />
              <Route path="/employer/post-job" element={<ProtectedRoute roles={['employer']}><PostJob /></ProtectedRoute>} />
              <Route path="/employer/my-jobs" element={<ProtectedRoute roles={['employer']}><ManageJobs /></ProtectedRoute>} />
              <Route path="/employer/jobs/:jobId/applicants" element={<ProtectedRoute roles={['employer']}><Applicants /></ProtectedRoute>} />

              {/* Admin */}
              <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminPanel /></ProtectedRoute>} />

              {/* 404 */}
              <Route path="*" element={
                <div className="min-h-[60vh] flex flex-col items-center justify-center">
                  <h1 className="text-6xl font-bold text-primary-500 mb-4">404</h1>
                  <p className="text-xl text-dark-500 dark:text-dark-400">Page not found</p>
                </div>
              } />
            </Routes>
          </main>
          <Footer />
        </div>
        <Toaster position="top-right" toastOptions={{
          className: '!bg-white dark:!bg-dark-800 !text-dark-800 dark:!text-dark-100 !shadow-xl !rounded-xl !border !border-dark-200 dark:!border-dark-700',
          duration: 3000
        }} />
      </Router>
    </Provider>
  );
}
