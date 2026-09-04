// Factory function that returns middleware for a specific role
// Usage: roleMiddleware("recruiter") or roleMiddleware("student")
const roleMiddleware = (requiredRole) => {
  return (req, res, next) => {
    // authMiddleware must run before this, so req.user should exist
    if (!req.user) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    if (req.user.role !== requiredRole) {
      return res.status(403).json({
        message: `Access denied. This route is for ${requiredRole}s only.`,
      });
    }

    next();
  };
};

module.exports = roleMiddleware;
