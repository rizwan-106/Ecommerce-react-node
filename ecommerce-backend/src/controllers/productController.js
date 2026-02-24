import cloudinary from "../config/cloudinary.js";
import Product from "../models/Product.js";
import { createError } from "../utils/createError.js";
import streamifier from "streamifier";

export const createProduct = async (req, res, next) => {
  let uploadedImages = [];
  try {
    if (!req.files || req.files.length === 0) {
      return next(createError("At least one image is required", 400));
    }
    if (req.files && req.files.length > 0) {
      uploadedImages = await Promise.all(
        req.files.map((file) => {
          return new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
              { folder: "products" },
              (error, result) => {
                if (error) return reject(error);
                resolve({
                  public_id: result.public_id,
                  url: result.secure_url,
                });
              },
            );

            streamifier.createReadStream(file.buffer).pipe(stream);
          });
        }),
      );
    }
    const { title, description, price, category } = req.body;

    const product = await Product.create({
      title,
      description,
      price,
      category,
      images: uploadedImages,
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (err) {
    for (let img of uploadedImages) {
      await cloudinary.uploader.destroy(img.public_id);
    }
    console.log(err);
    next(createError("Internal Server Error", 500));
  }
};

export const getAllProducts = async (req, res, next) => {
  try {
    const { sort = "createdAt", order = "asc", category = "" } = req.query;
    const sortOrder = order === "desc" ? -1 : 1;
    let filter = {};
    if (category.trim()) {
      filter.category = { $regex: category, $options: "i" }; // Case-insensitive search
    }

    const products = await Product.find(filter).sort({ [sort]: sortOrder });
    res.status(200).json({
      success: true,
      products,
    });
  } catch (err) {
    console.log(err);
    next(createError("Internal Server Error", 500));
  }
};

export const getProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return next(createError("Product not found", 404));
    }
    res.status(200).json({
      success: true,
      product,
    });
  } catch (err) {
    next(createError("Internal Server Error", 500));
  }
};

export const updateProduct = async (req, res, next) => {
  let uploadedImages = [];
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return next(createError("Product not found", 404));
    }

    if (req.files && req.files.length > 0) {
      // Upload new images
      for (let file of req.files) {
        const result = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "products" },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            },
          );

          streamifier.createReadStream(file.buffer).pipe(stream);
        });

        uploadedImages.push({
          public_id: result.public_id,
          url: result.secure_url,
        });
      }
      //  Delete old images from Cloudinary
      for (let img of product.images) {
        await cloudinary.uploader.destroy(img.public_id);
      }
    } else {
      uploadedImages = product.images;
    }
    const { title, description, price, category } = req.body;
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      {
        title,
        description,
        price,
        category,
        images: uploadedImages,
      },
      { returnDocument: "after", runValidators: true },
    );
    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct,
    });
  } catch (err) {
    for (let img of uploadedImages) {
      await cloudinary.uploader.destroy(img.public_id);
    }
    console.log(err);
    next(createError("Internal Server Error", 500));
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return next(createError("Product not found", 404));
    }
    // Delete img from cloudinary
    for (let img of product.images) {
      await cloudinary.uploader.destroy(img.public_id);
    }

    await product.deleteOne();

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(createError("Internal Server Error", 500));
  }
};
