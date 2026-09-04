const SavedJob = require("../models/SavedJob");

// POST /api/saved-jobs/:jobId — save or unsave a job (toggle)
const toggleSaveJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    // Check if already saved
    const existing = await SavedJob.findOne({
      student: req.user._id,
      job: jobId,
    });

    if (existing) {
      // Unsave it
      await SavedJob.findByIdAndDelete(existing._id);
      return res.json({ message: "Job unsaved", saved: false });
    }

    // Save it
    await SavedJob.create({
      student: req.user._id,
      job: jobId,
    });

    res.status(201).json({ message: "Job saved", saved: true });
  } catch (error) {
    console.error("Toggle save job error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/saved-jobs — get all saved jobs for the current student
const getSavedJobs = async (req, res) => {
  try {
    const savedJobs = await SavedJob.find({ student: req.user._id })
      .populate({
        path: "job",
        populate: { path: "postedBy", select: "name company" },
      })
      .sort({ savedAt: -1 });

    res.json(savedJobs);
  } catch (error) {
    console.error("Get saved jobs error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/saved-jobs/check/:jobId — check if a job is saved by the current student
const checkIfSaved = async (req, res) => {
  try {
    const existing = await SavedJob.findOne({
      student: req.user._id,
      job: req.params.jobId,
    });

    res.json({ saved: !!existing });
  } catch (error) {
    console.error("Check if saved error:", error.message);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { toggleSaveJob, getSavedJobs, checkIfSaved };
