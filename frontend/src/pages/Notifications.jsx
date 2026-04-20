import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlineBell, HiOutlineCheckCircle, HiOutlineExclamation, HiOutlineInformationCircle } from 'react-icons/hi';
import { fetchNotifications } from '../redux/slices/authSlice';
import API from '../utils/api';

const typeIcons = {
  info: HiOutlineInformationCircle,
  success: HiOutlineCheckCircle,
  warning: HiOutlineExclamation,
  application: HiOutlineBell
};

const typeColors = {
  info: 'text-blue-500 bg-blue-50 dark:bg-blue-900/20',
  success: 'text-green-500 bg-green-50 dark:bg-green-900/20',
  warning: 'text-amber-500 bg-amber-50 dark:bg-amber-900/20',
  application: 'text-primary-500 bg-primary-50 dark:bg-primary-900/20'
};

export default function Notifications() {
  const dispatch = useDispatch();
  const { notifications } = useSelector(state => state.auth);

  useEffect(() => { dispatch(fetchNotifications()); }, [dispatch]);

  const markRead = async (id) => {
    try {
      await API.put(`/auth/notifications/${id}/read`);
      dispatch(fetchNotifications());
    } catch (err) { /* silent */ }
  };

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-dark-900 dark:text-white">Notifications</h1>
          <p className="text-dark-500 dark:text-dark-400 mt-1">{notifications.filter(n => !n.read).length} unread</p>
        </motion.div>

        {notifications.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-dark-800 rounded-2xl">
            <HiOutlineBell className="w-16 h-16 text-dark-300 mx-auto mb-4" />
            <p className="text-dark-500 text-lg">No notifications yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notif, i) => {
              const Icon = typeIcons[notif.type] || HiOutlineBell;
              const colorClass = typeColors[notif.type] || typeColors.info;
              return (
                <motion.div key={notif._id || i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => !notif.read && markRead(notif._id)}
                  className={`flex items-start gap-4 p-4 bg-white dark:bg-dark-800 rounded-2xl border transition-all cursor-pointer hover:shadow-md ${
                    notif.read ? 'border-dark-100 dark:border-dark-700 opacity-70' : 'border-primary-200 dark:border-primary-700'
                  }`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${colorClass}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-dark-800 dark:text-white text-sm">{notif.message}</p>
                    <p className="text-xs text-dark-400 mt-1">{new Date(notif.createdAt).toLocaleString()}</p>
                  </div>
                  {!notif.read && <span className="w-2.5 h-2.5 bg-primary-500 rounded-full mt-2 shrink-0" />}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
