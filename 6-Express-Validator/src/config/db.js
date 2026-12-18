import mongoose from "mongoose";
import config from "./env.js";

const connectToDB = async () => {
    await mongoose.connect(config.MONGO_URI)
    console.log('Database connected with server')
}

export default connectToDB