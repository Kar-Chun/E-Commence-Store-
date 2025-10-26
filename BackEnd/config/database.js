


import mongoose from "mongoose";

export const connectDB = async () => {
    try{
        const con = await mongoose.connect(process.env.MONGO_DB_URL);
        console.log(`MongoDB connected: ${con.connection.host}`);
    }catch(error){
        process.exit(1);
    }
}