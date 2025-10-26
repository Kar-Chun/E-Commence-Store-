

import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/database.js";
import productRoutes from "./routes/product.route.js"
import path from "path"

process.env.NODE_ENV = process.env.NODE_ENV || "production";

const app = express();
dotenv.config();
const PORT = process.env.PORT || 5000;

const __dirname = path.resolve();

app.use(express.json()); //allows us to accept json data in req.body

app.use("/api/products", productRoutes)

if (process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname, "/FrontEnd/dist")));

    app.get(/.*/, (req,res)=>{
        res.sendFile(path.resolve(__dirname, "FrontEnd", "dist", "index.html"))
    })
}

app.listen(PORT, () => {
    connectDB();
    console.log("Server started at http://localhost:"+PORT)
});
