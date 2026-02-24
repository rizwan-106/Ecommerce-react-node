import { createError } from "../utils/createError.js";

export const validateRegister = (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      throw createError("All fields are required", 400);
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw createError("Invalid email format", 400);
    }

    if (password.length < 8) {
      throw createError("Password must be at least 8 characters", 400);
    }
    next();
  } catch (err) {
    next(err);
  }
};

export const validateLogin = (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      throw createError("Email and password are required", 400);
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw createError("Invalid email format", 400);
    }
    if (password.length < 8) {
      throw createError("Password must be at least 8 characters", 400);
    }
    next();
  } catch (err) {
    next(err);
  }
};
