import { Request, Response } from "express";
import { Blog } from "../../models";
import { clampString, isSafeImageUrl } from "../../utils/validation";

const addBlog = async (req: Request, res: Response): Promise<Response> => {
  try {
    const {
      blogImageUrl,
      innerCoverURL,
      title,
      subDescription,
      description1,
      description2,
      description3,
    } = req.body;

    const cleanTitle = clampString(title, 200);
    const cleanSub = clampString(subDescription, 400);
    const cleanDesc1 = clampString(description1, 4000);
    const cleanDesc2 = clampString(description2, 4000) || cleanDesc1;
    const cleanDesc3 = clampString(description3, 4000) || cleanSub;

    if (
      !cleanTitle ||
      !cleanSub ||
      !cleanDesc1 ||
      !isSafeImageUrl(blogImageUrl) ||
      !isSafeImageUrl(innerCoverURL || blogImageUrl)
    ) {
      return res.status(400).json({
        status: 400,
        message: "Valid title, summary, content, and image URLs are required.",
      });
    }

    const newBlog = await Blog.create({
      blogImageUrl: blogImageUrl.trim(),
      innerCoverURL: (innerCoverURL || blogImageUrl).trim(),
      title: cleanTitle,
      subDescription: cleanSub,
      description1: cleanDesc1,
      description2: cleanDesc2,
      description3: cleanDesc3,
    });

    return res.status(201).json({
      status: 201,
      message: "Blog created successfully.",
      data: newBlog,
    });
  } catch (error) {
    console.error("Error saving blog:", error);
    return res.status(500).json({ status: 500, message: "Internal Server Error" });
  }
};

export default addBlog;
