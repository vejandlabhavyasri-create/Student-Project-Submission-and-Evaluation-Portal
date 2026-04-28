const Project = require('../models/Project');

// @desc    Create a new project
// @route   POST /api/projects
// @access  Private/Faculty
const createProject = async (req, res) => {
  const { title, description, deadline } = req.body;

  try {
    const project = await Project.create({
      title,
      description,
      deadline,
      createdBy: req.user._id,
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all projects
// @route   GET /api/projects
// @access  Private
const getProjects = async (req, res) => {
  try {
    let projects;
    // If faculty, return their projects. If student, return all projects.
    if (req.user.role === 'faculty') {
      projects = await Project.find({ createdBy: req.user._id }).populate('createdBy', 'name email');
    } else {
      projects = await Project.find({}).populate('createdBy', 'name email');
    }
    
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Private
const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('createdBy', 'name email');

    if (project) {
      res.json(project);
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createProject, getProjects, getProjectById };
