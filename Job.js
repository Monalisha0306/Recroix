const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title:        { type: String, required: true },
  company:      { type: String, required: true },
  location:     { type: String, required: true },
  type:         { type: String, enum: ['Full-time', 'Part-time', 'Remote', 'Internship'], required: true },
  description:  { type: String, required: true },
  requirements: { type: [String], default: [] },
  salary:       { type: String, default: 'Not disclosed' },
  recruiter:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  isOpen:       { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);