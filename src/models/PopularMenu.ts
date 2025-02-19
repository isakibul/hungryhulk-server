import mongoose, { Document, Schema } from "mongoose";

export interface IPopularMenu extends Document {
  imageUrl?: string;
  title?: string;
  ratings?: string;
}

const popularMenuSchema = new Schema<IPopularMenu>({
  imageUrl: String,
  title: String,
  ratings: String,
});

const PopularMenu = mongoose.model<IPopularMenu>("PopularMenu", popularMenuSchema);

export default PopularMenu;
