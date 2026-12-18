import config from "../config/env.js"
import mongoose from "mongoose"

export const connectToDB=async()=>{
    try{
        await mongoose.connect(config.MONGO_URI)
        console.log("MongoDB connected to server")
    }
    catch(err){
        console.log("Error while connecting DB", err)
    }
}

export default connectToDB