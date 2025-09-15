import asyncHandler from "express-async-handler";
import bcrypt from "bcrypt";
import User from "../models/User.js";
import { errorResponse, successResponse } from "../utils/response.js";
import { generateToken } from "../utils/generateToken.js";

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
  console.log("existingUser", existingUser)
  if (existingUser) {
    return errorResponse(res, "Email is already registered", 409);
  }

  // Create user
  const user = await User.create({
    name,
    email,
    password,
  });

  return successResponse(res, user, "User registered successfully", 201);
});

// @desc    User Login
// @route   POST /api/auth/login
// @access  Public
export const login = asyncHandler(async (req, res) => {
    console.log("req", req.body)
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
    secure: false,
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24 * 7,
  });

  return successResponse(res, { user, token }, "Login successful", 200);
});

// @desc    Get Current User (Profile)
// @route   GET /api/auth/me
// @access  Private
export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");

  if (!user) {
    return errorResponse(res, "User not found", 404);
  }

  return successResponse(res, user, "User fetch successfully", 200)
});

// @desc    Get Logout User
// @route   GET /api/auth/lohout
// @access  Private
export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("usertoken", {
    httpOnly: true,
    secure: false,
    sameSite: "none",
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});
