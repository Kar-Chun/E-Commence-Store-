

import express from "express"
import Product from "../model/product.model.js";
import mongoose from "mongoose";

const router = express.Router();

router.post("/", async (req, res) => {
    const product = req.body;

    if (!product.name || !product.price || !product.image) {
        return res.status(400).json({ success: false, message: "Please provide all fields!" })
    }

    const newProduct = new Product(product) //check the validation and store in the Product object

    try {
        await newProduct.save();
        res.status(201).json({ success: true, data: newProduct })
    } catch {
        res.status(500).json({ success: false, message: "Server error" })
    }
});

router.delete("/:id", async (req, res) => {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ success: false, message: "Product does not exist" })
    }

    try {
        await Product.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "Product deleted" })
    } catch {
        res.status(500).json({ success: false, message: "Server error" })
    }
})

router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.status(201).json(products);
    } catch {
        res.status(500).json({ success: false, message: "No product found" })
    }

})

router.put("/:id", async (req, res) => {
    const { id } = req.params
    const updatedProduct = req.body

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ success: false, message: "Product does not exist" })
    }

    try {
        const product = await Product.findByIdAndUpdate(id, updatedProduct, { new: true });
        res.status(200).json({ success: true, data: product })
    } catch {
        res.status(500).json({ success: false, message: "Error updating product" })
    }
})

export default router;