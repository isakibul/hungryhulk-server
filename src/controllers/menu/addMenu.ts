import { Request, Response } from "express";
import { Menu } from "../../models";

const addMenu = async (req: Request, res: Response): Promise<Response | void> => {
  try {
    const { imageUrl, title, category, ratings, description, price } = req.body;

    if (!imageUrl || !title || !category || !ratings || !description || !price) {
      return res.status(400).send("Missing required fields.");
    }

    const newMenu = new Menu({
      imageUrl,
      title,
      category,
      ratings,
      description,
      price,
    });

    try {
      await newMenu.save();
      return res.status(201).send("Menu created successfully.");
    } catch (saveError) {
      console.error("Error saving menu:", saveError);
      return res.status(500).send("Error saving menu to the database.");
    }
  } catch (error) {
    console.error("Error processing request:", error);
    return res.status(500).send("Internal Server Error");
  }
};

export default addMenu;
