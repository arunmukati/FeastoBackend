const jwt = require("jsonwebtoken");

// Verify JWT token middleware
exports.verifyToken = (req, res, next) => {
  try {
    const token =
      req.cookies?.token || req.headers["authorization"]?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Access denied. No token provided.",
        status: "failed",
      });
    }

    jwt.verify(token, process.env.SECRET_KEY, (err, decoded) => {
      if (err) {
        return res.status(403).json({
          message: "Invalid or expired token",
          status: "failed",
        });
      }

      // decoded should contain { id, role }
      req.user = decoded;
      next();
    });
  } catch (err) {
    res.status(500).json({
      message: "Server error in token verification",
      error: err.message,
    });
  }
};

// Role-based middleware
exports.checkRole = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied. You do not have permission.",
        status: "failed",
      });
    }
    next();
  };
};
