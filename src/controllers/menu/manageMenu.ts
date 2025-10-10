import { Request, Response } from "express";
import mongoose from "mongoose";
import Menu from "../../models/Menu";

export const updateMenu = async (req: Request, res: Response): Promise<Response> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid menu ID." });
    }

    const { title, category, ratings, description, price, imageUrl } = req.body;
    const updated = await Menu.findByIdAndUpdate(
      id,
      {
        ...(title !== undefined && { title }),
        ...(category !== undefined && { category }),
        ...(ratings !== undefined && { ratings: String(ratings) }),
        ...(description !== undefined && { description }),
        ...(price !== undefined && { price: String(price) }),
        ...(imageUrl !== undefined && { imageUrl }),
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ status: 404, message: "Menu item not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "Menu item updated successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("Error updating menu item:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const deleteMenu = async (req: Request, res: Response): Promise<Response> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid menu ID." });
    }

    const deleted = await Menu.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ status: 404, message: "Menu item not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "Menu item deleted successfully.",
      data: deleted,
    });
  } catch (error) {
    console.error("Error deleting menu item:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};
