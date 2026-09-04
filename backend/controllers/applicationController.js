const Application = require("../models/Application");
const Job = require("../models/Job");

// POST /api/applications/:jobId — apply to a job (student only)
const applyToJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    // Check if the job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      student: req.user._id,
    });

    if (existingApplication) {
      return res.status(400).json({ message: "You have already applied to this job" });
    }

    // Create the application
    const application = await Application.create({
      job: jobId,
      student: req.user._id,
    });

    res.status(201).json(application);
  } catch (error) {
    console.error("Apply to job error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/applications/my — get current student's applications
const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ student: req.user._id })
      .populate({
        path: "job",
        populate: { path: "postedBy", select: "name company" },
      })
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    console.error("Get my applications error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/applications/job/:jobId — get all applicants for a job (recruiter only)
const getApplicantsForJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    // Verify the job belongs to this recruiter
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only view applicants for your own jobs" });
    }

    const applications = await Application.find({ job: jobId })
      .populate("student", "name email skills education resume")
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    console.error("Get applicants error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// PUT /api/applications/:id/status — update application status (recruiter only)
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["Applied", "Shortlisted", "Rejected", "Selected"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const application = await Application.findById(req.params.id).populate("job");

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    // Verify the recruiter owns the job this application is for
    if (application.job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized to update this application" });
    }

    application.status = status;
    await application.save();

    // Return the updated application with populated fields
    const updated = await Application.findById(application._id)
      .populate("student", "name email skills education resume")
      .populate("job", "title");

    res.json(updated);
  } catch (error) {
    console.error("Update application status error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  applyToJob,
  getMyApplications,
  getApplicantsForJob,
  updateApplicationStatus,
};
