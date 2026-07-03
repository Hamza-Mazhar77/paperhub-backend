import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const registerUserService = async (userData) => {
  const { email, phone, password } = userData;

  // Check existing email
  if (email) {
    const emailExists = await User.findOne({ email });

    if (emailExists) {
      throw new Error("Email already exists.");
    }
  }

  // Check existing phone
  if (phone) {
    const phoneExists = await User.findOne({ phone });

    if (phoneExists) {
      throw new Error("Phone number already exists.");
    }
  }

  // Hash Password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create User
  const user = await User.create({
    ...userData,
    password: hashedPassword,
  });

  return user;
};

export const loginUserService = async (login, password) => {
  // 1. find user by email or phone
  const user = await User.findOne({
    $or: [{ email: login }, { phone: login }],
  }).populate("college program");

  if (!user) {
    throw new Error("Invalid credentials");
  }

  // 2. check password
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  // 3. generate JWT token
  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  return { user, token };
};