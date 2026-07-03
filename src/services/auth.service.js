import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { generateToken } from "../utils/jwt.js";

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
  const user = await User.findOne({
    $or: [
      { email: login },
      { phone: login }
    ]
  })
    .populate("college")
    .populate("program");

  if (!user) {
    throw new Error("Invalid email/phone or password.");
  }

  const isPasswordCorrect = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordCorrect) {
    throw new Error("Invalid email/phone or password.");
  }

  const token = generateToken(user);

  return {
    user,
    token,
  };
};