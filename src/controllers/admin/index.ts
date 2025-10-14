import { Request, Response } from "express";
import mongoose from "mongoose";
import {
  Blog,
  ContactMessage,
  Menu,
  NewsletterSubscriber,
  Order,
  Reservation,
} from "../../models";
import User, { UserRole } from "../../models/User";
import { AuthRequest } from "../../middleware/auth";

export const getAdminStats = async (_req: Request, res: Response): Promise<Response> => {
  try {
    const [
      totalMenus,
      totalOrders,
      pendingOrders,
      totalReservations,
      totalBlogs,
      totalUsers,
      totalMessages,
      totalSubscribers,
      revenueResult,
      recentOrders,
      recentReservations,
    ] = await Promise.all([
      Menu.countDocuments(),
      Order.countDocuments(),
      Order.countDocuments({ status: "PENDING" }),
      Reservation.countDocuments(),
      Blog.countDocuments(),
      User.countDocuments(),
      ContactMessage.countDocuments(),
      NewsletterSubscriber.countDocuments(),
      Order.aggregate([
        { $match: { status: { $ne: "CANCELLED" } } },
        { $group: { _id: null, totalRevenue: { $sum: "$totalPrice" } } },
      ]),
      Order.find().sort({ createdAt: -1 }).limit(5),
      Reservation.find().sort({ createdAt: -1 }).limit(5),
    ]);

    const totalRevenue = Number(
      (revenueResult[0]?.totalRevenue ?? 0).toFixed(2)
    );

    return res.status(200).json({
      status: 200,
      data: {
        counts: {
          totalMenus,
          totalOrders,
          pendingOrders,
          totalReservations,
          totalBlogs,
          totalUsers,
          totalMessages,
          totalSubscribers,
          totalRevenue,
        },
        recentOrders,
        recentReservations,
      },
    });
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const getAllUsers = async (_req: Request, res: Response): Promise<Response> => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return res.status(200).json({ status: 200, data: users });
  } catch (error) {
    console.error("Error fetching users:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const updateUserRole = async (
  req: AuthRequest,
  res: Response
): Promise<Response> => {
  try {
    const id = String(req.params.id);
    const { role } = req.body as { role?: UserRole };

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid user ID." });
    }

    if (role !== "ADMIN" && role !== "CUSTOMER") {
      return res.status(400).json({ status: 400, message: "Invalid role." });
    }

    if (req.user?.id === id && role !== "ADMIN") {
      return res.status(400).json({
        status: 400,
        message: "You cannot remove your own admin privileges.",
      });
    }

    const updated = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ status: 404, message: "User not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "User role updated.",
      data: updated,
    });
  } catch (error) {
    console.error("Error updating user role:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const getAllContactMessages = async (
  _req: Request,
  res: Response
): Promise<Response> => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    return res.status(200).json({ status: 200, data: messages });
  } catch (error) {
    console.error("Error fetching contact messages:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const deleteContactMessage = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid message ID." });
    }

    const deleted = await ContactMessage.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ status: 404, message: "Message not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "Contact message deleted.",
      data: deleted,
    });
  } catch (error) {
    console.error("Error deleting contact message:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const getAllNewsletterSubscribers = async (
  _req: Request,
  res: Response
): Promise<Response> => {
  try {
    const subscribers = await NewsletterSubscriber.find().sort({ createdAt: -1 });
    return res.status(200).json({ status: 200, data: subscribers });
  } catch (error) {
    console.error("Error fetching newsletter subscribers:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};
