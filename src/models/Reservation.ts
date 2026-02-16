import mongoose, { Document, Schema } from "mongoose";

export interface IReservation extends Document {
  name: string;
  email: string;
  phone?: string;
  guests: number;
  date: string;
  time: string;
  notes?: string;
  status: "PENDING" | "CONFIRMED" | "CANCELLED";
}

const reservationSchema = new Schema<IReservation>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    guests: { type: Number, required: true, min: 1, max: 20, default: 2 },
    date: { type: String, required: true },
    time: { type: String, required: true },
    notes: { type: String, trim: true },
    status: {
      type: String,
      enum: ["PENDING", "CONFIRMED", "CANCELLED"],
      default: "PENDING",
    },
  },
  { timestamps: true }
);

reservationSchema.index({ date: 1, status: 1 });
reservationSchema.index({ createdAt: -1 });

const Reservation = mongoose.model<IReservation>("Reservation", reservationSchema);

export default Reservation;
