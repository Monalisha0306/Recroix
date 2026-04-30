const Application = require('../models/Application');
const User        = require('../models/User');
const Job         = require('../models/Job');
const upload      = require('../config/multer');
const fs          = require('fs');
const path        = require('path');
const pdfParse    = require('pdf-parse');
const { calculateATS } = require('../utils/atsScorer');

const extractResumeText = async (filePath) => {
  try {
    const ext = path.extname(filePath).toLowerCase();
    if (ext === '.pdf') {
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdfParse(dataBuffer);
      return data.text;
    }
    return fs.readFileSync(filePath, 'utf8');
  } catch (err) {
    return '';
  }
};

exports.uploadResume = [
  upload.single('resume'),
  async (req, res) => {
    try {
      if (!req.file)
        return res.status(400).json({ message: 'Please upload a PDF or DOC file' });
      const user = await User.findByIdAndUpdate(
        req.user._id, { resume: req.file.path }, { new: true }
      ).select('-password');
      res.json({ message: 'Resume uploaded successfully', user });
    } catch (err) { res.status(500).json({ message: err.message }); }
  }
];

exports.applyToJob = async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;
    const candidate = await User.findById(req.user._id);
    if (!candidate.resume)
      return res.status(400).json({ message: 'Please upload your resume first' });

    const existing = await Application.findOne({ job: jobId, candidate: req.user._id });
    if (existing)
      return res.status(400).json({ message: 'You have already applied for this job' });

    const job = await Job.findById(jobId);

    const resumeText = await extractResumeText(candidate.resume);
    const atsResult  = calculateATS(
      resumeText,
      job.title,
      job.description,
      job.requirements || []
    );

    const application = await Application.create({
      job: jobId,
      candidate: req.user._id,
      resume: candidate.resume,
      coverLetter,
      atsScore:   atsResult.score,
      atsDetails: atsResult,
    });

    res.status(201).json(application);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ candidate: req.user._id })
      .populate('job', 'title company location type isOpen')
      .sort('-createdAt');
    res.json(applications);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getJobApplications = async (req, res) => {
  try {
    const applications = await Application.find({ job: req.params.jobId })
      .populate('candidate', 'name email skills bio resume')
      .sort('-atsScore');
    res.json(applications);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.updateStatus = async (req, res) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id, { status: req.body.status }, { new: true }
    );
    if (!application)
      return res.status(404).json({ message: 'Application not found' });
    res.json(application);
  } catch (err) { res.status(500).json({ message: err.message }); }
};