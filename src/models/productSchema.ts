import mongoose, { Schema, Document, Types } from "mongoose";
import { ref } from "process";

export interface Iproducts extends Document {
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  image?: string[]; // optional array of image URLs
  category_id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
const productSchema = new Schema<Iproducts>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true, default: 0 },
    image: [{ type: String }],
    category_id: { type: Schema.Types.ObjectId, ref: "categoriesModel" },
  },
  { timestamps: true } // automatically adds createdAt and updatedAt
);

export const productModel = mongoose.model<Iproducts>(
  "products",
  productSchema
);
