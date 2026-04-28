const Submission = require('../models/Submission');
const Project = require('../models/Project');

// @desc    Submit a project
// @route   POST /api/submissions
// @access  Private/Student
const submitProject = async (req, res) => {
  const { projectId } = req.body;

  try {
    const project = await Project.findById(projectId);

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    const fileUrl = `/${req.file.path.replace(/\\/g, '/')}`; // Support windows path formatting

    // Check if late
    const isLate = new Date() > new Date(project.deadline);

    const submission = await Submission.create({
      studentId: req.user._id,
      projectId,
      fileUrl,
      status: isLate ? 'late' : 'submitted',
    });

    res.status(201).json(submission);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get submissions
// @route   GET /api/submissions
// @access  Private
const getSubmissions = async (req, res) => {
  try {
    let submissions;
    if (req.user.role === 'faculty') {
      // Faculty get submissions for projects they created
      const projects = await Project.find({ createdBy: req.user._id }).select('_id');
      const projectIds = projects.map((p) => p._id);
      
      submissions = await Submission.find({ projectId: { $in: projectIds } })
        .populate('studentId', 'name email')
        .populate('projectId', 'title deadline');
    } else {
      // Students get their own submissions
      submissions = await Submission.find({ studentId: req.user._id })
        .populate('projectId', 'title deadline');
    }
    
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { submitProject, getSubmissions };
