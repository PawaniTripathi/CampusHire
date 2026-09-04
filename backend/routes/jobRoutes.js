const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getRecruiterJobs,
} = require("../controllers/jobController");

const router = express.Router();

// ---- Order matters! Specific routes BEFORE parameterized routes ----

// Recruiter-only: get my posted jobs (must be before /:id)
router.get(
  "/recruiter/my-jobs",
  authMiddleware,
  roleMiddleware("recruiter"),
  getRecruiterJobs
);

// Public routes (anyone can browse jobs)
router.get("/", getAllJobs);

// Recruiter-only: create a new job
router.post(
  "/",
  authMiddleware,
  roleMiddleware("recruiter"),
  createJob
);

// Public: get a single job by ID
router.get("/:id", getJobById);

// Recruiter-only: update and delete
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("recruiter"),
  updateJob
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("recruiter"),
  deleteJob
);

module.exports = router;
