import Product from "../model/productModel.js";

export const createProduct = async (req, res, next) => {
  try {
    const { title, price } = req.body;
    const numericPrice = Number(price);

    if (!title?.trim() || price === undefined || price === "" ||
        !Number.isFinite(numericPrice) || numericPrice < 0) {
      return res.status(400).json({ message: "Enter a valid title and price" });
    }
    if (!req.file?.path) {
      return res.status(400).json({ message: "Please select a product image" });
    }

    const product = await Product.create({
      title: title.trim(),
      price: numericPrice,
      image: req.file.path,
      createdBy: req.user?._id,
    });
    res.status(201).json({ message: "Product created", product });
  } catch (error) {
    next(error);
  }
};

export const getProducts = async (_req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ products });
  } catch (error) {
    next(error);
  }
};
