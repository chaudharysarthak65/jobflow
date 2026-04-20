const express = require('express');
const router = express.Router();
const { getStats, getAllUsers, deleteUser, getAllJobs, adminDeleteJob } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('admin'));

router.get('/stats', getStats);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.get('/jobs', getAllJobs);
router.delete('/jobs/:id', adminDeleteJob);

module.exports = router;
