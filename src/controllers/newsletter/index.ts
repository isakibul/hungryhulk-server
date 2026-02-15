import { Request, Response } from "express";
import NewsletterSubscriber from "../../models/NewsletterSubscriber";
import { isValidEmail } from "../../utils/validation";

export const subscribeNewsletter = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { email } = req.body as { email?: string };
    if (!isValidEmail(email)) {
      return res.status(400).json({
        status: 400,
        message: "A valid email address is required.",
      });
    }

    const normalized = email.trim().toLowerCase();
    const existing = await NewsletterSubscriber.findOne({ email: normalized }).lean();
    if (existing) {
      return res.status(200).json({
        status: 200,
        message: "You are already subscribed to our newsletter.",
        data: existing,
      });
    }

    const subscriber = await NewsletterSubscriber.create({ email: normalized });
    return res.status(201).json({
      status: 201,
      message: "Subscribed to HungryHulk newsletter!",
      data: subscriber,
    });
  } catch (error) {
    console.error("Error subscribing to newsletter:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};
