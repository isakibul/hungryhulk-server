import { Request, Response } from "express";
import mongoose from "mongoose";
import PopularMenu from "../../models/PopularMenu";

export const updatePopularMenu = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid popular menu ID." });
    }

    const { title, ratings, imageUrl } = req.body;
    const updated = await PopularMenu.findByIdAndUpdate(
      id,
      {
        ...(title !== undefined && { title }),
        ...(ratings !== undefined && { ratings: String(ratings) }),
        ...(imageUrl !== undefined && { imageUrl }),
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ status: 404, message: "Popular dish not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "Popular dish updated successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("Error updating popular dish:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const deletePopularMenu = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid popular menu ID." });
    }

    const deleted = await PopularMenu.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ status: 404, message: "Popular dish not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "Popular dish deleted successfully.",
      data: deleted,
    });
  } catch (error) {
    console.error("Error deleting popular dish:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};
