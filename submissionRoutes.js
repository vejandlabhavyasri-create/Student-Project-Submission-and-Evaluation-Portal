const express = require('express');
const router = express.Router();
const { submitProject, getSubmissions } = require('../controllers/submissionController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/')
  .get(protect, getSubmissions)
  .post(protect, upload.single('file'), submitProject);

module.exports = router;
