const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  projectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true,
  },
  fileUrl: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'submitted', 'late'],
    default: 'submitted',
  },
}, {
  timestamps: true,
});

const Submission = mongoose.model('Submission', submissionSchema);
module.exports = Submission;
