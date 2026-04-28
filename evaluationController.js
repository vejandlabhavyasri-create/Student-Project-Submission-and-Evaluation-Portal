const Evaluation = require('../models/Evaluation');
const Submission = require('../models/Submission');

// @desc    Evaluate a submission
// @route   POST /api/evaluations
// @access  Private/Faculty
const evaluateSubmission = async (req, res) => {
  const { submissionId, grade, feedback } = req.body;

  try {
    const submission = await Submission.findById(submissionId);

    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    const evaluationExists = await Evaluation.findOne({ submissionId });

    if (evaluationExists) {
      // Update existing evaluation
      evaluationExists.grade = grade;
      evaluationExists.feedback = feedback;
      const updatedEval = await evaluationExists.save();
      return res.json(updatedEval);
    }

    const evaluation = await Evaluation.create({
      submissionId,
      facultyId: req.user._id,
      grade,
      feedback,
    });

    res.status(201).json(evaluation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get evaluation for a submission
// @route   GET /api/evaluations/submission/:submissionId
// @access  Private
const getEvaluation = async (req, res) => {
  try {
    const evaluation = await Evaluation.findOne({ submissionId: req.params.submissionId })
      .populate('facultyId', 'name');
    
    if (evaluation) {
      res.json(evaluation);
    } else {
      res.status(404).json({ message: 'Evaluation not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { evaluateSubmission, getEvaluation };
