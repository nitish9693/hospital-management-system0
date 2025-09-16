
const roleMiddleware = (roles) => {
  return (req, res, next) => {
    try {
      if (!req.user) {
        return res.status(401).json({ 
          success: false,
          message: "Not authenticated" 
        });
      }

      if (!roles.includes(req.user.role)) {
        return res.status(403).json({ 
          success: false,
          message: "Access denied: Insufficient role" 
        });
      }

      next();
    } catch (error) {
      res.status(500).json({ 
        success: false,
        message: "Role verification failed", 
        error: error.message 
      });
    }
  };
};

module.exports = roleMiddleware;
