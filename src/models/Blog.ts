import { Document, Schema, model } from "mongoose";

export interface IBlog extends Document {
  blogImageUrl: string;
  innerCoverURL: string;
  title: string;
  subDescription: string;
  description1: string;
  description2: string;
  description3: string;
}

const blogSchema = new Schema<IBlog>({
  blogImageUrl: { type: String, required: true },
  innerCoverURL: { type: String, required: true },
  title: { type: String, required: true },
  subDescription: { type: String, required: true },
  description1: { type: String, required: true },
  description2: { type: String, required: true },
  description3: { type: String, required: true },
});

const Blog = model<IBlog>("Blog", blogSchema);

export default Blog;
