const Job = require('../models/Job');

exports.createJob = async (req, res) => {
  try {
    const job = await Job.create({ ...req.body, recruiter: req.user._id });
    res.status(201).json(job);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getJobs = async (req, res) => {
  try {
    const { keyword, location, type } = req.query;
    const filter = { isOpen: true };
    if (keyword)  filter.title    = { $regex: keyword,  $options: 'i' };
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (type)     filter.type     = type;
    const jobs = await Job.find(filter)
      .populate('recruiter', 'name company')
      .sort('-createdAt');
    res.json(jobs);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('recruiter', 'name company email');
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ recruiter: req.user._id }).sort('-createdAt');
    res.json(jobs);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.recruiter.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });
    Object.assign(job, req.body);
    await job.save();
    res.json(job);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.recruiter.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not authorized' });
    await job.deleteOne();
    res.json({ message: 'Job deleted successfully' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};