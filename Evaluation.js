const mongoose = require('mongoose');

const evaluationSchema = new mongoose.Schema({
  submissionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Submission',
    required: true,
  },
  facultyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  grade: {
    type: String, // Can be A, B, C or numeric 100, 90 etc.
    required: true,
  },
  feedback: {
    type: String,
    required: true,
  },
}, {
  timestamps: true,
});

const Evaluation = mongoose.model('Evaluation', evaluationSchema);
module.exports = Evaluation;
