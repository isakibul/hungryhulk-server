import { Request, Response } from "express";
import mongoose from "mongoose";
import Review from "../../models/Review";

export const updateReview = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid review ID." });
    }

    const { name, review, clientImageUrl } = req.body;
    const updated = await Review.findByIdAndUpdate(
      id,
      {
        ...(name !== undefined && { name }),
        ...(review !== undefined && { review }),
        ...(clientImageUrl !== undefined && { clientImageUrl }),
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ status: 404, message: "Review not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "Review updated successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("Error updating review:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const deleteReview = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid review ID." });
    }

    const deleted = await Review.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ status: 404, message: "Review not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "Review deleted successfully.",
      data: deleted,
    });
  } catch (error) {
    console.error("Error deleting review:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};
