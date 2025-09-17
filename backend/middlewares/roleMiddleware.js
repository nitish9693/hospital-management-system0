// middlewares/roleMiddleware.js

// roles = array of allowed roles
const roleMiddleware = (roles) => {
  return (req, res, next) => {
    try {
      //  user not find  (JWT verify not done)
      if (!req.user) {
        return res.status(401).json({ 
          success: false,
          message: "Not authenticated" 
        });
      }

      //  user  role allowed list me nhi ho to
      if (!roles.includes(req.user.role)) {
        return res.status(403).json({ 
          success: false,
          message: "Access denied: Insufficient role" 
        });
      }

      // all checks passed, proceed to next middleware/controller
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
