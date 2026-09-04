const Job = require("../models/Job");

// GET /api/jobs — get all jobs with optional search & filters
const getAllJobs = async (req, res) => {
  try {
    const { search, type, location } = req.query;

    // Build a filter object based on query params
    const filter = {};

    // Search by title (case-insensitive partial match)
    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    // Filter by job type
    if (type) {
      filter.type = type;
    }

    // Filter by location (case-insensitive partial match)
    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    // Fetch jobs, newest first, and populate the recruiter's name & company
    const jobs = await Job.find(filter)
      .populate("postedBy", "name company")
      .sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    console.error("Get all jobs error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/jobs/:id — get a single job by ID
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("postedBy", "name company email");

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json(job);
  } catch (error) {
    console.error("Get job by ID error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/jobs — create a new job (recruiter only)
const createJob = async (req, res) => {
  try {
    const { title, description, type, location, skills } = req.body;

    const job = await Job.create({
      title,
      description,
      type,
      location,
      skills: skills || [],
      postedBy: req.user._id,
    });

    // Populate the recruiter info before sending back
    const populatedJob = await Job.findById(job._id).populate("postedBy", "name company");

    res.status(201).json(populatedJob);
  } catch (error) {
    console.error("Create job error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// PUT /api/jobs/:id — update a job (recruiter only, own job)
const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Make sure only the recruiter who posted it can edit
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only edit your own job postings" });
    }

    const { title, description, type, location, skills } = req.body;

    job.title = title || job.title;
    job.description = description || job.description;
    job.type = type || job.type;
    job.location = location || job.location;
    job.skills = skills || job.skills;

    await job.save();

    const updatedJob = await Job.findById(job._id).populate("postedBy", "name company");
    res.json(updatedJob);
  } catch (error) {
    console.error("Update job error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE /api/jobs/:id — delete a job (recruiter only, own job)
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Make sure only the recruiter who posted it can delete
    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only delete your own job postings" });
    }

    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: "Job deleted successfully" });
  } catch (error) {
    console.error("Delete job error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/jobs/recruiter/my-jobs — get jobs posted by the logged-in recruiter
const getRecruiterJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user._id })
      .populate("postedBy", "name company")
      .sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    console.error("Get recruiter jobs error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getRecruiterJobs,
};
