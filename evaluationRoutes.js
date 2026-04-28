const express = require('express');
const router = express.Router();
const { evaluateSubmission, getEvaluation } = require('../controllers/evaluationController');
const { protect, faculty } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, faculty, evaluateSubmission);

router.route('/submission/:submissionId')
  .get(protect, getEvaluation);

module.exports = router;
