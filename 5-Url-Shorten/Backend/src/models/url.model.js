import mongoose from "mongoose";

const UrlSchema = mongoose.Schema({
    originalUrl: {
        type: String,
        required: true,
    },
    shortCode: {
        type: String,
        required: true,
    },
    clicks: {   
        type: Number,
        // required: true,
        default: 0,
    }
}, {
    timestamps: true
})

const urlModel = mongoose.model("urls", UrlSchema)

export default urlModel