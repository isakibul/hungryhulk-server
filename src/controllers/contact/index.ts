import { Request, Response } from "express";
import ContactMessage from "../../models/ContactMessage";

export const createContactMessage = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({
        status: 400,
        message: "Name, email, and message are required.",
      });
    }

    const saved = await ContactMessage.create({ name, email, message });
    return res.status(201).json({
      status: 201,
      message: "Message received! We will respond shortly.",
      data: saved,
    });
  } catch (error) {
    console.error("Error saving contact message:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};
