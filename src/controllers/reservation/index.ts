import { Request, Response } from "express";
import Reservation from "../../models/Reservation";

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
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    return res.status(200).json({ status: 200, data: reservations });
  } catch (error) {
    console.error("Error fetching reservations:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};
