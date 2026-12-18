import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    price: {
        amount: {
            type: Number,
            required: true,
        },
        currency: {
            default: "INR",
            type: String,
            required: true,
        }
    }
})

const productModel = new mongoose.model('Product', productSchema)

export default productModel