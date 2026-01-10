import { verifyToken } from "../utils/jwt.js";

export const validateUser = (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is missing",
      });
    }

    const decoded = jwt.verifyToken(token);

    if (decoded === null) {
      return res.status(401).json({
        message: "Invalid Token",
      });
    } else {
      req.user = {
        id: decoded.id,
        email: decoded.email,
      };
      next();
    }
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Please login again",
      error: error.message,
    });
  }
};
