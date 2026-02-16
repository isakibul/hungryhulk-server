import mongoose, { Document, Schema } from "mongoose";

export interface OrderItem {
  menuId?: string;
  title: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

export interface IOrder extends Document {
  userId?: string;
  customerName: string;
  customerEmail: string;
  deliveryAddress: string;
  items: OrderItem[];
  totalQuantity: number;
  totalPrice: number;
  status: "PENDING" | "PREPARING" | "DELIVERED" | "CANCELLED";
}

const orderSchema = new Schema<IOrder>(
  {
    userId: { type: String, trim: true },
    customerName: { type: String, required: true, trim: true },
    customerEmail: { type: String, required: true, trim: true, lowercase: true },
    deliveryAddress: { type: String, required: true, trim: true },
    items: [
      {
        menuId: String,
        title: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true, min: 1 },
        imageUrl: String,
      },
    ],
    totalQuantity: { type: Number, required: true, min: 1 },
    totalPrice: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["PENDING", "PREPARING", "DELIVERED", "CANCELLED"],
      default: "PENDING",
    },
  },
  { timestamps: true }
);

orderSchema.index({ userId: 1, createdAt: -1 });
orderSchema.index({ customerEmail: 1, createdAt: -1 });
orderSchema.index({ status: 1, createdAt: -1 });

const Order = mongoose.model<IOrder>("Order", orderSchema);

export default Order;
