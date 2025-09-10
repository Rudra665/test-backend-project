import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    inStock: { type: Boolean, required: true },
    rating: { type: Number, required: false },
    description: { type: String, required: false },
  },
  {
    timestamps: true,
  }
);
export default mongoose.model("Product", productSchema);
