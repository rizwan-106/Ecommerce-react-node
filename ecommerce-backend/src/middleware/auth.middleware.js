import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { createError } from "./../utils/createError.js";
export const isAuthenticated = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "Not logged in",
      });
    }
    const token = authHeader.split(" ")[1];
    const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = await User.findById(decode.id);
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expired, please login again",
        isTokenExpired: true,
      });
    }
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};
export const isAdmin = (req, res, next) => {
  if (req.user?.role === "admin") return next();
  return next(createError("Access denied", 403));
};
