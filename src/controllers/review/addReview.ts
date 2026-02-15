import { Request, Response } from "express";
import { Review } from "../../models";
import { clampString, isSafeImageUrl } from "../../utils/validation";

const addReview = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { clientImageUrl, name, review } = req.body;

    const cleanName = clampString(name, 100);
    const cleanReview = clampString(review, 1000);

    if (!cleanName || !cleanReview || !isSafeImageUrl(clientImageUrl)) {
      return res.status(400).json({
        status: 400,
        message: "Valid guest name, review text, and avatar URL are required.",
      });
    }

    const newReview = await Review.create({
      clientImageUrl: clientImageUrl.trim(),
      name: cleanName,
      review: cleanReview,
    });

    return res.status(201).json({
      status: 201,
      message: "Review created successfully.",
      data: newReview,
    });
  } catch (error) {
    console.error("Error saving review:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export default addReview;
