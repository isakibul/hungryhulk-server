import { Request, Response } from "express";
import { Blog } from "../../models";

const addBlog = async (req: Request, res: Response): Promise<Response | void> => {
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

    if (
      !blogImageUrl ||
      !innerCoverURL ||
      !title ||
      !subDescription ||
      !description1 ||
      !description2 ||
      !description3
    ) {
      return res.status(400).send("Missing required fields.");
    }

    const newBlog = new Blog({
      blogImageUrl,
      innerCoverURL,
      title,
      subDescription,
      description1,
      description2,
      description3,
    });

    try {
      await newBlog.save();
      return res.status(201).send("Blog created successfully.");
    } catch (saveError) {
      console.error("Error saving blog:", saveError);
      return res.status(500).send("Error saving blog to the database.");
    }
  } catch (error) {
    console.error("Error processing request:", error);
    return res.status(500).send("Internal Server Error");
  }
};

export default addBlog;
