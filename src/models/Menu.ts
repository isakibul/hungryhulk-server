import mongoose, { Document, Schema } from "mongoose";

export interface IMenu extends Document {
  imageUrl?: string;
  title?: string;
  category?: string;
  ratings?: string;
  description?: string;
  price?: string;
}

const menuSchema = new Schema<IMenu>({
  imageUrl: String,
  title: String,
  category: String,
  ratings: String,
  description: String,
  price: String,
});

const Menu = mongoose.model<IMenu>("Menu", menuSchema);

export default Menu;
