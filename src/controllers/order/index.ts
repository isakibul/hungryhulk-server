import { Request, Response } from "express";
import mongoose from "mongoose";
import Order from "../../models/Order";
import Menu from "../../models/Menu";
import { AuthRequest } from "../../middleware/auth";
import {
  clampString,
  isValidEmail,
  parseNumericPrice,
} from "../../utils/validation";

const ALLOWED_ORDER_STATUSES = ["PENDING", "PREPARING", "DELIVERED", "CANCELLED"] as const;
const MAX_ITEMS_PER_ORDER = 30;
const MAX_QTY_PER_ITEM = 50;

export const createOrder = async (
  req: AuthRequest,
  res: Response
): Promise<Response> => {
  try {
    const { customerName, customerEmail, deliveryAddress, items } = req.body;

    const cleanName = clampString(customerName, 100);
    const cleanAddress = clampString(deliveryAddress, 300);

    if (
      !cleanName ||
      !isValidEmail(customerEmail) ||
      !cleanAddress ||
      !Array.isArray(items) ||
      items.length === 0 ||
      items.length > MAX_ITEMS_PER_ORDER
    ) {
      return res.status(400).json({
        status: 400,
        message: "Valid customer details and 1-30 cart items are required.",
      });
    }

    const menuIds = items
      .map((i) => String(i._id || i.menuId || ""))
      .filter((id) => mongoose.Types.ObjectId.isValid(id));

    const dbMenus =
      menuIds.length > 0
        ? await Menu.find({ _id: { $in: menuIds } }).lean()
        : [];
    const menuMap = new Map(dbMenus.map((m) => [String(m._id), m]));

    const normalizedItems = items.map((item) => {
      const id = String(item._id || item.menuId || "");
      const authoritative = menuMap.get(id);
      const price = authoritative
        ? parseNumericPrice(authoritative.price)
        : parseNumericPrice(item.price);
      const quantity = Math.min(
        MAX_QTY_PER_ITEM,
        Math.max(1, Math.floor(Number(item.quantity) || 1))
      );

      return {
        menuId: id || undefined,
        title: clampString(authoritative?.title || item.title, 120) || "Menu Item",
        price,
        quantity,
        imageUrl: authoritative?.imageUrl || item.imageUrl,
      };
    });

    const totalQuantity = normalizedItems.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = Number(
      normalizedItems.reduce((sum, i) => sum + i.price * i.quantity, 0).toFixed(2)
    );

    const order = await Order.create({
      userId: req.user?.id,
      customerName: cleanName,
      customerEmail: customerEmail.trim().toLowerCase(),
      deliveryAddress: cleanAddress,
      items: normalizedItems,
      totalQuantity,
      totalPrice,
    });

    return res.status(201).json({
      status: 201,
      message: "Order placed successfully!",
      data: order,
    });
  } catch (error) {
    console.error("Error creating order:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const getAllOrders = async (_req: Request, res: Response): Promise<Response> => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json({ status: 200, data: orders });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const getMyOrders = async (
  req: AuthRequest,
  res: Response
): Promise<Response> => {
  try {
    if (!req.user) {
      return res.status(401).json({ status: 401, message: "Unauthorized" });
    }

    const orders = await Order.find({
      $or: [{ userId: req.user.id }, { customerEmail: req.user.email }],
    })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({ status: 200, data: orders });
  } catch (error) {
    console.error("Error fetching customer orders:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const updateOrderStatus = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = String(req.params.id);
    const { status } = req.body as { status?: string };

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid order ID." });
    }

    if (
      !status ||
      !ALLOWED_ORDER_STATUSES.includes(status as (typeof ALLOWED_ORDER_STATUSES)[number])
    ) {
      return res.status(400).json({
        status: 400,
        message: "Invalid order status.",
      });
    }

    const updated = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ status: 404, message: "Order not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "Order status updated.",
      data: updated,
    });
  } catch (error) {
    console.error("Error updating order status:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const updateOrder = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid order ID." });
    }

    const { customerName, customerEmail, deliveryAddress, status } = req.body;
    if (
      status !== undefined &&
      !ALLOWED_ORDER_STATUSES.includes(status as (typeof ALLOWED_ORDER_STATUSES)[number])
    ) {
      return res.status(400).json({ status: 400, message: "Invalid order status." });
    }

    if (customerEmail !== undefined && !isValidEmail(customerEmail)) {
      return res.status(400).json({ status: 400, message: "Invalid email address." });
    }

    const updated = await Order.findByIdAndUpdate(
      id,
      {
        ...(customerName !== undefined && {
          customerName: clampString(customerName, 100),
        }),
        ...(customerEmail !== undefined && {
          customerEmail: customerEmail.trim().toLowerCase(),
        }),
        ...(deliveryAddress !== undefined && {
          deliveryAddress: clampString(deliveryAddress, 300),
        }),
        ...(status !== undefined && { status }),
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ status: 404, message: "Order not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "Order updated successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("Error updating order:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const deleteOrder = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid order ID." });
    }

    const deleted = await Order.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ status: 404, message: "Order not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "Order deleted successfully.",
      data: deleted,
    });
  } catch (error) {
    console.error("Error deleting order:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};
