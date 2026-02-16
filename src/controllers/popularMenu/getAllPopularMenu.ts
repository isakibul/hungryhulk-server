import { Request, Response } from "express";
import { PopularMenu } from "../../models";

const getAll = async (_req: Request, res: Response): Promise<Response> => {
  try {
    const popularMenu = await PopularMenu.find().lean();
    res.setHeader("Cache-Control", "public, max-age=30, stale-while-revalidate=60");
    return res.status(200).json({ status: 200, data: popularMenu });
  } catch (error) {
    console.error("Error fetching popular menu:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export default getAll;
