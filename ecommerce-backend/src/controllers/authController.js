import {
  loginUserService,
  registerUserService,
} from "../services/authService.js";
export const registerUser = async (req, res, next) => {
  try {
    console.log(req.body);
    const { name, email, password } = req.body;
    await registerUserService(name, email, password);
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
    });
  } catch (err) {
    next(err);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { token, ...user } = await loginUserService(email, password);
    return res.status(200).json({
      success: true,
      message: `Welcome back ${user.name}`,
      token,
      user,
    });
  } catch (error) {
    next(error);
  }
};
