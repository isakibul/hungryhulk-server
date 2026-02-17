import { Request, Response } from "express";
import { Blog } from "../../models";

const getAllBlog = async (_req: Request, res: Response): Promise<Response> => {
  try {
    const blog = await Blog.find().lean();
    res.setHeader("Cache-Control", "public, max-age=30, stale-while-revalidate=60");
    return res.status(200).json({ status: 200, data: blog });
  } catch (error) {
    console.error("Error fetching blog:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export default getAllBlog;
