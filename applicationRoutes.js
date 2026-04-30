const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/applicationController');
const { protect, recruiterOnly } = require('../middleware/authMiddleware');

router.post('/upload-resume', protect, ...ctrl.uploadResume);
router.post('/apply',         protect, ctrl.applyToJob);
router.get('/my',             protect, ctrl.getMyApplications);
router.get('/job/:jobId',     protect, recruiterOnly, ctrl.getJobApplications);
router.put('/:id/status',     protect, recruiterOnly, ctrl.updateStatus);

module.exports = router;