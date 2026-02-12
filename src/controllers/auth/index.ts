import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../../models/User";
import { AuthRequest, signToken } from "../../middleware/auth";
import { clampString, isValidEmail } from "../../utils/validation";

const DUMMY_PASSWORD_HASH =
  "$2a$10$CwTycUXWue0Thq9StjUM0uJ8u1q7oY6c7e2T5p6l9w8q2r3s4t5u6";

export const register = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { name, email, password } = req.body as {
      name?: string;
      email?: string;
      password?: string;
    };

    const cleanName = clampString(name, 100);
    if (!cleanName || !isValidEmail(email) || typeof password !== "string") {
      return res.status(400).json({
        status: 400,
        message: "Valid name, email, and password are required.",
      });
    }

    if (password.length < 6 || password.length > 72) {
      return res.status(400).json({
        status: 400,
        message: "Password must be between 6 and 72 characters.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail }).lean();
    if (existing) {
      return res.status(409).json({
        status: 409,
        message: "An account with this email already exists.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: cleanName,
      email: normalizedEmail,
      passwordHash,
      role: "CUSTOMER",
    });

    const payload = {
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
    };
    const token = signToken(payload);

    return res.status(201).json({
      status: 201,
      message: "Account created successfully.",
      data: { token, user: payload },
    });
  } catch (error) {
    console.error("Error registering user:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const login = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { email, password } = req.body as {
      email?: string;
      password?: string;
    };

    if (
      !isValidEmail(email) ||
      typeof password !== "string" ||
      password.length === 0 ||
      password.length > 72
    ) {
      return res.status(400).json({
        status: 400,
        message: "Valid email and password are required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail }).select("+passwordHash");

    if (!user) {
      await bcrypt.compare(password, DUMMY_PASSWORD_HASH);
      return res.status(401).json({
        status: 401,
        message: "Invalid email or password.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({
        status: 401,
        message: "Invalid email or password.",
      });
    }

    const payload = {
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
    };
    const token = signToken(payload);

    return res.status(200).json({
      status: 200,
      message: "Logged in successfully.",
      data: { token, user: payload },
    });
  } catch (error) {
    console.error("Error logging in:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const getCurrentUser = async (
  req: AuthRequest,
  res: Response
): Promise<Response> => {
  try {
    if (!req.user) {
      return res.status(401).json({ status: 401, message: "Unauthorized" });
    }
    const user = await User.findById(req.user.id).lean();
    if (!user) {
      return res.status(404).json({ status: 404, message: "User not found." });
    }

    return res.status(200).json({
      status: 200,
      data: {
        id: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Error fetching current user:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};
