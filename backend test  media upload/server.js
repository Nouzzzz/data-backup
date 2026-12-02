import express from "express";
import dotenv from "dotenv";
import connectDB from './config/db.js'
import productRoutes from "./routes/productRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

const port = process.env.PORT || 5000

app.use("/products", productRoutes);

app.listen(port, () => {
    console.log(`server running at ${port}`)
})

connectDB()