import { Request, Response } from "express";
import { Blog } from "../../models";

const getAllBlog = async (_req: Request, res: Response): Promise<Response> => {
  try {
    const blog = await Blog.find();
    return res.status(200).send({ status: 200, data: blog });
  } catch (error) {
    console.error("Error fetching blog:", error);
    return res.status(500).send("Internal Server Error");
  }
};

export default getAllBlog;
