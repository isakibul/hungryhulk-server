import { Request, Response } from "express";
import mongoose from "mongoose";
import Reservation from "../../models/Reservation";

const ALLOWED_RESERVATION_STATUSES = ["PENDING", "CONFIRMED", "CANCELLED"] as const;

export const createReservation = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { name, email, phone, guests, date, time, notes } = req.body;

    if (!name || !email || !date || !time) {
      return res.status(400).json({
        status: 400,
        message: "Name, email, date, and time are required.",
      });
    }

    const reservation = await Reservation.create({
      name,
      email,
      phone,
      guests: Number(guests) || 2,
      date,
      time,
      notes,
    });

    return res.status(201).json({
      status: 201,
      message: "Reservation submitted successfully.",
      data: reservation,
    });
  } catch (error) {
    console.error("Error creating reservation:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const getAllReservations = async (
  _req: Request,
  res: Response
): Promise<Response> => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json({ status: 200, data: reservations });
  } catch (error) {
    console.error("Error fetching reservations:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const updateReservationStatus = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = String(req.params.id);
    const { status } = req.body as { status?: string };

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid reservation ID." });
    }

    if (
      !status ||
      !ALLOWED_RESERVATION_STATUSES.includes(
        status as (typeof ALLOWED_RESERVATION_STATUSES)[number]
      )
    ) {
      return res.status(400).json({
        status: 400,
        message: "Invalid reservation status.",
      });
    }

    const updated = await Reservation.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ status: 404, message: "Reservation not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "Reservation status updated.",
      data: updated,
    });
  } catch (error) {
    console.error("Error updating reservation status:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const updateReservation = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid reservation ID." });
    }

    const { name, email, phone, guests, date, time, notes, status } = req.body;
    if (
      status !== undefined &&
      !ALLOWED_RESERVATION_STATUSES.includes(
        status as (typeof ALLOWED_RESERVATION_STATUSES)[number]
      )
    ) {
      return res.status(400).json({ status: 400, message: "Invalid reservation status." });
    }

    const updated = await Reservation.findByIdAndUpdate(
      id,
      {
        ...(name !== undefined && { name }),
        ...(email !== undefined && { email }),
        ...(phone !== undefined && { phone }),
        ...(guests !== undefined && { guests: Number(guests) || 2 }),
        ...(date !== undefined && { date }),
        ...(time !== undefined && { time }),
        ...(notes !== undefined && { notes }),
        ...(status !== undefined && { status }),
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ status: 404, message: "Reservation not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "Reservation updated successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("Error updating reservation:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const deleteReservation = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid reservation ID." });
    }

    const deleted = await Reservation.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ status: 404, message: "Reservation not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "Reservation deleted.",
      data: deleted,
    });
  } catch (error) {
    console.error("Error deleting reservation:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};
