import { Request, Response } from "express";
import { Review } from "../../models";

const getAllReview = async (_req: Request, res: Response): Promise<Response> => {
  try {
    const review = await Review.find().lean();
    res.setHeader("Cache-Control", "public, max-age=30, stale-while-revalidate=60");
    return res.status(200).json({ status: 200, data: review });
  } catch (error) {
    console.error("Error fetching review:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export default getAllReview;
