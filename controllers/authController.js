import asyncHandler from "express-async-handler";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import { errorResponse } from "../utils/response.js";
import {generateToken} from "../utils/generateToken.js"


// @desc    User Signup
// @route   POST /api/auth/signup
// @access  Public
export const signup = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return errorResponse(res, "All fields are required", 400);
  }

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return errorResponse(res, "Email is already registered", 409);
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  res.status(201).json({
    success: true,
    message: "User registered successfully",
  });
});

// @desc    User Login
// @route   POST /api/auth/login
// @access  Public
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;


  if (!email || !password) {
    return errorResponse(res, "Email and password are required", 400);
  }

  // Find user
  const user = await User.findOne({ email });
  if (!user) {
    return errorResponse(res, "Invalid email or password", 401);
  }

  const token = generateToken(user._id);

  // Send token as HTTP-only cookie
  res.cookie("usertoken", token, {
    httpOnly: true,
    secure: true,          // must be true with SameSite=None
    sameSite: "None",      // capital N sometimes works better
    maxAge: 1000 * 60 * 60 * 24 * 7
  });

  res.json({
    success: true,
    message: "Login successful", data: { user, token }
  });
})


// @desc    Get Current User (Profile)
// @route   GET /api/auth/me
// @access  Private
export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");

  if (!user) {
    return errorResponse(res, "User not found", 404);
  }

  res.status(200).json({
    success: true,
    data: user,
  });
});

// @desc    Get Logout User
// @route   GET /api/auth/lohout
// @access  Private
export const logout = asyncHandler(async (req, res) => {

  res.clearCookie("usertoken", {
    httpOnly: true,
    secure: true,
    sameSite: "None",
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});

