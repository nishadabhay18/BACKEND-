import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minLength: [3, "Name length should be more than 3"],
        maxLength: [50, "Name length should be less than 50"],
    },
    email: {
        type: String,
        required: true,
        unique: true,
        // match: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    },
    password: {
        required: true,
        type: String,
    },
    refreshToken: {
        type: String
    }
})

const userModel = mongoose.model("users", userSchema)

export default userModel