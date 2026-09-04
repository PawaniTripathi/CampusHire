const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const {
  toggleSaveJob,
  getSavedJobs,
  checkIfSaved,
} = require("../controllers/savedJobController");

const router = express.Router();

// All saved-job routes are for students only
router.post("/:jobId", authMiddleware, roleMiddleware("student"), toggleSaveJob);
router.get("/", authMiddleware, roleMiddleware("student"), getSavedJobs);
router.get("/check/:jobId", authMiddleware, roleMiddleware("student"), checkIfSaved);

module.exports = router;
