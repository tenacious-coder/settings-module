import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      const error = new Error("Authorization header missing");
      error.status = 401;
      throw error;
    }

    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7)
      : authHeader;

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "your-secret-key");

    // Attach user info to request
    req.user = {
      userId: decoded.userId,
      role: decoded.role || "user", // "user", "admin", "moderator"
    };

    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      error.status = 401;
      error.message = "Invalid token";
    } else if (error.name === "TokenExpiredError") {
      error.status = 401;
      error.message = "Token expired";
    }
    next(error);
  }
};

export const ownershipCheckMiddleware = (req, res, next) => {
  try {
    const requestedUserId = parseInt(req.params.userId, 10);
    const authenticatedUserId = req.user.userId;
    const userRole = req.user.role;

    // Allow access if:
    // 1. User is accessing their own data (ownership)
    // 2. User is an admin
    if (requestedUserId !== authenticatedUserId && userRole !== "admin") {
      const error = new Error(
        "Forbidden: You can only access your own settings"
      );
      error.status = 403;
      throw error;
    }

    next();
  } catch (error) {
    if (!error.status) {
      error.status = 403;
    }
    next(error);
  }
};