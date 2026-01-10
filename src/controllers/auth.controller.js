import { generateToken } from "../utils/jwt.js";
import User from "../models/user.model.js";

const register = async (req, res) => {
  console.log(req.body);
  const {
    firstName,
    lastName,
    email,
    NIDNumber,
    phoneNumber,
    password,
    bloodGroup,
  } = req.body;
  console.log(email);
  try {
    const userExist = await User.findOne({ email });
    if (userExist)
      return res
        .status(404)
        .json({ success: false, message: "User already exists" });

    const user = await User.create({
      firstName,
      lastName,
      email,
      NIDNumber,
      phoneNumber,
      password,
      bloodGroup,
    });

    res.status(201).json({
      success: true,
      message: "Registration successfull",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to register",
      error: error.message,
    });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email }).select("+password");
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "Invalid Credentials" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch)
      return res
        .status(404)
        .json({ success: false, message: "Invalid Credentials" });

    const token = generateToken(user._id, user.email);
    res.cookie("token", token);
    res.status(200).json({
      success: true,
      message: "Login successfull",
      user: {
        id: user._id,
        email: user.email,
      },
      token: token,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login fail",
      error: error.message,
    });
  }
};

const logout = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({
      success: true,
      message: "Logout successfull",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Logout fail",
      error: error.message,
    });
  }
};

const authController = {
  register,
  login,
  logout,
};
export default authController;
