const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true
  },
  applicant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  resume: { type: String, default: '' },
  coverLetter: { type: String, default: '', maxlength: 2000 },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'shortlisted', 'interview', 'offered', 'rejected'],
    default: 'pending'
  },
  notes: { type: String, default: '' }
}, { timestamps: true });

// One application per user per job
applicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);
