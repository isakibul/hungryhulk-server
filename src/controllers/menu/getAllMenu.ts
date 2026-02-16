import { Request, Response } from "express";
import { FilterQuery } from "mongoose";
import { Menu } from "../../models";
import { IMenu } from "../../models/Menu";

const getAllMenu = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { category, search } = req.query;
    const filter: FilterQuery<IMenu> = {};

    if (typeof category === "string" && category.trim() && category !== "All") {
      filter.category = category.trim();
    }

    if (typeof search === "string" && search.trim()) {
      const safe = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { title: { $regex: safe, $options: "i" } },
        { description: { $regex: safe, $options: "i" } },
      ];
    }

    const menu = await Menu.find(filter).lean();
    res.setHeader("Cache-Control", "public, max-age=30, stale-while-revalidate=60");
    return res.status(200).json({ status: 200, data: menu });
  } catch (error) {
    console.error("Error fetching menu:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export default getAllMenu;
