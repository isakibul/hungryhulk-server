import { Request, Response } from "express";
import ContactMessage from "../../models/ContactMessage";
import { clampString, isValidEmail } from "../../utils/validation";

export const createContactMessage = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { name, email, message } = req.body;
    const cleanName = clampString(name, 100);
    const cleanMessage = clampString(message, 2000);

    if (!cleanName || !isValidEmail(email) || !cleanMessage) {
      return res.status(400).json({
        status: 400,
        message: "Valid name, email, and message are required.",
      });
    }

    const saved = await ContactMessage.create({
      name: cleanName,
      email: email.trim().toLowerCase(),
      message: cleanMessage,
    });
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
