import { Request, Response } from "express";
import { Menu } from "../../models";

const getAllMenu = async (_req: Request, res: Response): Promise<Response> => {
  try {
    const menu = await Menu.find();
    return res.status(200).send({ status: 200, data: menu });
  } catch (error) {
    console.error("Error fetching menu:", error);
    return res.status(500).send("Internal Server Error");
  }
};

export default getAllMenu;
