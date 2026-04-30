const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/jobController');
const { protect, recruiterOnly } = require('../middleware/authMiddleware');

router.get('/',       ctrl.getJobs);
router.get('/my',     protect, recruiterOnly, ctrl.getMyJobs);
router.get('/:id',    ctrl.getJobById);
router.post('/',      protect, recruiterOnly, ctrl.createJob);
router.put('/:id',    protect, recruiterOnly, ctrl.updateJob);
router.delete('/:id', protect, recruiterOnly, ctrl.deleteJob);

module.exports = router;