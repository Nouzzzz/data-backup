import Product from "../models/productModel.js";
export const createProduct = async (req, res) => {
    try {
        const { title, price } = req.body;
        const product = await Product.create({
            title,
            price,
            image: req.file.path,
        });
        res.json(product);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};