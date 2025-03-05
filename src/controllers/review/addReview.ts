import { Request, Response } from "express";
import { Review } from "../../models";

const addReview = async (req: Request, res: Response): Promise<Response | void> => {
  try {
    const { clientImageUrl, name, review } = req.body;

    if (!clientImageUrl || !name || !review) {
      return res.status(400).send("Missing required fields.");
    }

    const newReview = new Review({
      clientImageUrl,
      name,
      review,
    });

    try {
      await newReview.save();
      return res.status(201).send("Review created successfully.");
    } catch (saveError) {
      console.error("Error saving review:", saveError);
      return res.status(500).send("Error saving review to the database.");
    }
  } catch (error) {
    console.error("Error processing request:", error);
    return res.status(500).send("Internal Server Error");
  }
};

export default addReview;
