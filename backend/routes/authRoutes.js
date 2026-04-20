const express = require('express');
const router = express.Router();
const { register, login, getMe, updateProfile, toggleSaveJob, getNotifications, markNotificationRead } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);
router.put('/profile', protect, upload.single('resume'), updateProfile);
router.put('/save-job/:jobId', protect, toggleSaveJob);
router.get('/notifications', protect, getNotifications);
router.put('/notifications/:id/read', protect, markNotificationRead);

module.exports = router;
