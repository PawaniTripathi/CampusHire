const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const {
  applyToJob,
  getMyApplications,
  getApplicantsForJob,
  updateApplicationStatus,
} = require("../controllers/applicationController");

const router = express.Router();

// Student routes
router.post(
  "/:jobId",
  authMiddleware,
  roleMiddleware("student"),
  applyToJob
);

router.get(
  "/my",
  authMiddleware,
  roleMiddleware("student"),
  getMyApplications
);

// Recruiter routes
router.get(
  "/job/:jobId",
  authMiddleware,
  roleMiddleware("recruiter"),
  getApplicantsForJob
);

router.put(
  "/:id/status",
  authMiddleware,
  roleMiddleware("recruiter"),
  updateApplicationStatus
);

module.exports = router;
