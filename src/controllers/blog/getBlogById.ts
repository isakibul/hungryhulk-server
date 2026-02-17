import { Request, Response } from "express";
import { Types } from "mongoose";
import { Blog } from "../../models";

const getBlogById = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params as { id: string };
    if (!Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid blog ID" });
    }

    const blog = await Blog.findById(id).lean();
    if (!blog) {
      return res.status(404).json({ status: 404, message: "Blog not found" });
    }

    res.setHeader("Cache-Control", "public, max-age=30, stale-while-revalidate=60");
    return res.status(200).json({ status: 200, data: blog });
  } catch (error) {
    console.error("Error fetching blog by ID:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export default getBlogById;
