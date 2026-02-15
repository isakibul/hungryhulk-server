import { Request, Response } from "express";
import { PopularMenu } from "../../models";
import { clampString, isSafeImageUrl } from "../../utils/validation";

const addPopularMenu = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { imageUrl, title, ratings } = req.body;
    const cleanTitle = clampString(title, 120);

    if (!cleanTitle || !isSafeImageUrl(imageUrl)) {
      return res.status(400).json({
        status: 400,
        message: "Valid dish title and image URL are required.",
      });
    }

    const newPopularMenu = await PopularMenu.create({
      imageUrl: imageUrl.trim(),
      title: cleanTitle,
      ratings: String(Math.min(5, Math.max(1, Number(ratings) || 5))),
    });

    return res.status(201).json({
      status: 201,
      message: "Popular menu created successfully.",
      data: newPopularMenu,
    });
  } catch (error) {
    console.error("Error saving popular menu:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export default addPopularMenu;
