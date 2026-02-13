import { Request, Response } from "express";
import { Menu } from "../../models";
import {
  clampString,
  isSafeImageUrl,
  parseNumericPrice,
} from "../../utils/validation";

const addMenu = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { imageUrl, title, category, ratings, description, price } = req.body;

    const cleanTitle = clampString(title, 120);
    const cleanCategory = clampString(category, 60);
    const cleanDescription = clampString(description, 600);
    const numericPrice = parseNumericPrice(price);

    if (!cleanTitle || !cleanCategory || !isSafeImageUrl(imageUrl)) {
      return res.status(400).json({
        status: 400,
        message: "Valid title, category, and image URL are required.",
      });
    }

    const newMenu = await Menu.create({
      imageUrl: imageUrl.trim(),
      title: cleanTitle,
      category: cleanCategory,
      ratings: String(Math.min(5, Math.max(1, Number(ratings) || 5))),
      description: cleanDescription,
      price: numericPrice.toFixed(2),
    });

    return res.status(201).json({
      status: 201,
      message: "Menu created successfully.",
      data: newMenu,
    });
  } catch (error) {
    console.error("Error saving menu:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export default addMenu;
