import { Request, Response } from "express";
import mongoose from "mongoose";
import Blog from "../../models/Blog";

export const updateBlog = async (req: Request, res: Response): Promise<Response> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid blog ID." });
    }

    const {
      title,
      blogImageUrl,
      innerCoverURL,
      subDescription,
      description1,
      description2,
      description3,
    } = req.body;

    const updated = await Blog.findByIdAndUpdate(
      id,
      {
        ...(title !== undefined && { title }),
        ...(blogImageUrl !== undefined && { blogImageUrl }),
        ...(innerCoverURL !== undefined && { innerCoverURL }),
        ...(subDescription !== undefined && { subDescription }),
        ...(description1 !== undefined && { description1 }),
        ...(description2 !== undefined && { description2 }),
        ...(description3 !== undefined && { description3 }),
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ status: 404, message: "Blog post not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "Blog post updated successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("Error updating blog post:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export const deleteBlog = async (req: Request, res: Response): Promise<Response> => {
  try {
    const id = String(req.params.id);
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: 400, message: "Invalid blog ID." });
    }

    const deleted = await Blog.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ status: 404, message: "Blog post not found." });
    }

    return res.status(200).json({
      status: 200,
      message: "Blog post deleted successfully.",
      data: deleted,
    });
  } catch (error) {
    console.error("Error deleting blog post:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};
