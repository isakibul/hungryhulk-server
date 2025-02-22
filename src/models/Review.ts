import mongoose, { Document, Schema } from "mongoose";

export interface IReview extends Document {
  clientImageUrl?: string;
  name?: string;
  review?: string;
}

const reviewSchema = new Schema<IReview>({
  clientImageUrl: String,
  name: String,
  review: String,
});

const Review = mongoose.model<IReview>("Review", reviewSchema);

export default Review;
