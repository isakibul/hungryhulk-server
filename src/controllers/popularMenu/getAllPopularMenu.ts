import { Request, Response } from "express";
import { PopularMenu } from "../../models";

const getAll = async (_req: Request, res: Response): Promise<Response> => {
  try {
    const popularMenu = await PopularMenu.find();
    return res.status(200).send({ status: 200, data: popularMenu });
  } catch (error) {
    console.error("Error fetching popular menu:", error);
    return res.status(500).send("Internal Server Error");
  }
};

export default getAll;
