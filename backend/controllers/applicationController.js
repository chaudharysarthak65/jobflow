const Application = require('../models/Application');
const Job = require('../models/Job');
const User = require('../models/User');

// @desc    Apply to a job
// @route   POST /api/applications/:jobId
const applyToJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }
    if (job.status !== 'active') {
      return res.status(400).json({ success: false, message: 'This job is no longer accepting applications' });
    }

    // Check if already applied
    const existingApp = await Application.findOne({ job: req.params.jobId, applicant: req.user._id });
    if (existingApp) {
      return res.status(400).json({ success: false, message: 'You have already applied to this job' });
    }

    const applicationData = {
      job: req.params.jobId,
      applicant: req.user._id,
      coverLetter: req.body.coverLetter || '',
      resume: req.file ? `/uploads/${req.file.filename}` : req.user.resume || ''
    };

    const application = await Application.create(applicationData);

    // Update job application count
    await Job.findByIdAndUpdate(req.params.jobId, { $inc: { applicationsCount: 1 } });

    // Send notification to employer
    const employer = await User.findById(job.postedBy);
    if (employer) {
      employer.notifications.push({
        message: `${req.user.name} applied to "${job.title}"`,
        type: 'application',
        link: `/employer/jobs/${job._id}/applicants`
      });
      await employer.save();
    }

    res.status(201).json({ success: true, application });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: 'You have already applied to this job' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get seeker's applications
// @route   GET /api/applications/me
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate({
        path: 'job',
        select: 'title company location salary jobType status companyLogo',
        populate: { path: 'postedBy', select: 'name company' }
      })
      .sort('-createdAt');
    res.json({ success: true, applications });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get applicants for a job (employer)
// @route   GET /api/applications/job/:jobId
const getJobApplicants = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }
    if (job.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const applications = await Application.find({ job: req.params.jobId })
      .populate('applicant', 'name email phone skills experience education resume avatar')
      .sort('-createdAt');
    res.json({ success: true, applications, job });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update application status (employer)
// @route   PUT /api/applications/:id/status
const updateApplicationStatus = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate('job');
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    if (application.job.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    application.status = req.body.status;
    if (req.body.notes) application.notes = req.body.notes;
    await application.save();

    // Notify applicant
    const applicant = await User.findById(application.applicant);
    if (applicant) {
      applicant.notifications.push({
        message: `Your application for "${application.job.title}" has been ${req.body.status}`,
        type: req.body.status === 'rejected' ? 'warning' : 'success',
        link: `/my-applications`
      });
      await applicant.save();
    }

    res.json({ success: true, application });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { applyToJob, getMyApplications, getJobApplicants, updateApplicationStatus };
