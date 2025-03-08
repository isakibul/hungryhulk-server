import { Request, Response } from "express";
import { Review } from "../../models";

const getAllReview = async (_req: Request, res: Response): Promise<Response> => {
  try {
    const review = await Review.find();
    return res.status(200).send({ status: 200, data: review });
  } catch (error) {
    console.error("Error fetching review:", error);
    return res.status(500).send("Internal Server Error");
  }
};

export default getAllReview;
