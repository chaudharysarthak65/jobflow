const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: [true, 'Job description is required'],
    maxlength: 5000
  },
  company: {
    type: String,
    required: [true, 'Company name is required']
  },
  companyLogo: { type: String, default: '' },
  location: {
    type: String,
    required: [true, 'Location is required']
  },
  salary: {
    min: { type: Number, default: 0 },
    max: { type: Number, default: 0 }
  },
  category: {
    type: String,
    required: true,
    enum: ['Technology', 'Marketing', 'Design', 'Sales', 'Finance', 'Healthcare', 'Education', 'Engineering', 'Management', 'Other']
  },
  jobType: {
    type: String,
    enum: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'],
    default: 'Full-time'
  },
  experienceLevel: {
    type: String,
    enum: ['Entry', 'Mid', 'Senior', 'Lead', 'Executive'],
    default: 'Entry'
  },
  requirements: [{ type: String }],
  skills: [{ type: String }],
  benefits: [{ type: String }],
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  applicationsCount: { type: Number, default: 0 },
  status: {
    type: String,
    enum: ['active', 'closed', 'draft'],
    default: 'active'
  },
  deadline: { type: Date }
}, { timestamps: true });

// Text index for search
jobSchema.index({ title: 'text', description: 'text', company: 'text', location: 'text' });

module.exports = mongoose.model('Job', jobSchema);
