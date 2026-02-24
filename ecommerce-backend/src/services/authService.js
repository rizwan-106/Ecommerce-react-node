import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import { createError } from "../utils/createError.js";

export const registerUserService = async (name, email, password) => {
  const isUserExist = await User.findOne({ email });
  if (isUserExist) throw createError("Email already registered, Please login.", 409);

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "user",
  });
  return user;
};

export const loginUserService = async (email, password) => {
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    throw createError("Invalid email or password", 401);
  }
  if (!(await bcrypt.compare(password, user.password))) {
    throw createError("Invalid email or password", 401);
  }
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id, user.role),
  };
};
