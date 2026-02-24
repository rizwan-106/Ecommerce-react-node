import mongoose from "mongoose";

const ratingSchema = new mongoose.Schema({
  rate: { type: Number, default: 0 },
  count: { type: Number, default: 0 },
});

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String },
    images: [
      {
        public_id: { type: String, required: true },
        url: { type: String, required: true },
      },
    ],
    rating: ratingSchema,
  },
  { timestamps: true },
);

const Product = mongoose.model("Product", productSchema);
export default Product;
