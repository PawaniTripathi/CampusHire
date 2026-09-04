const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const { calculateMatchScore } = require("../controllers/matchController");

const router = express.Router();

// Student-only route to calculate job match percentage
router.post(
  "/",
  authMiddleware,
  roleMiddleware("student"),
  calculateMatchScore
);

module.exports = router;
