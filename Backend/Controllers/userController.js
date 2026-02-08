import { UserModel } from "../Models/userModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

// Function to create a JWT token
const createToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.TOKEN_EXPIRY,
  });
};

// User registration handler
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: "Please fill all fields", success: false });
  }

  const existingUser = await UserModel.findOne({ email });
  if (existingUser) {
    return res
      .status(409)
      .json({ success: false, message: "User already exists with this email" });
  }

  if (!validator.isEmail(email)) {
    return res
      .status(400)
      .json({ message: "Please enter a valid email", success: false });
  }

  if (password.length < 8) {
    return res
      .status(400)
      .json({ message: "Please enter a strong password", success: false });
  }

  try {
    const hashedPassword = await bcrypt.hash(
      password,
      await bcrypt.genSalt(10)
    );

    const newUser = new UserModel({ name, email, password: hashedPassword });
    const user = await newUser.save();

    res.status(201).json({
      user,
      success: true,
      message: "User created successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// User login handler
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please fill all fields", success: false });
    }

    const user = await UserModel.findOne({ email });
    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found with this email", success: false });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res
        .status(401)
        .json({ message: "Invalid credentials", success: false });
    }

    const token = createToken(user._id);

    const options = {
      httpOnly: true,
      secure: false,
    };

    res.status(200).cookie("token", token, options).json({
      success: true,
      message: "User logged in successfully",
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      error,
    });
  }
};

export const currentUserDetails = async (req, res) => {
  try {
    const userData = await UserModel.findById(req.userId);
    res.json({
      userData,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
    });
  }
};

export const handleLogout = (req, res) => {
  try {
    res.cookie("token", "", {
      expires: new Date(0),
      httpOnly: true,
      secure: true,
    });

    res.json({
      success: true,
      message: "User logged out successfully",
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Logout failed",
    });
  }
};
