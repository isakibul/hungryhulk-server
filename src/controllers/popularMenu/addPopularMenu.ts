import { Request, Response } from "express";
import { PopularMenu } from "../../models";

const addPopularMenu = async (req: Request, res: Response): Promise<Response | void> => {
  try {
    const { imageUrl, title, ratings } = req.body;
    if (!imageUrl || !title || !ratings) {
      return res.status(400).send("Missing required fields.");
    }

    const newPopularMenu = new PopularMenu({
      imageUrl,
      title,
      ratings,
    });

    try {
      await newPopularMenu.save();
      return res.status(201).send("Popular menu created successfully.");
    } catch (saveError) {
      console.error("Error saving menu:", saveError);
      return res.status(500).send("Error saving popular menu to the database.");
    }
  } catch (error) {
    console.error("Error processing request:", error);
    return res.status(500).send("Internal Server Error");
  }
};

export default addPopularMenu;
