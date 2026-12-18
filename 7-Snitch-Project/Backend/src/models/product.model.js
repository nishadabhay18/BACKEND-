import mongoose from 'mongoose'


const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minLength: 2,
        maxLength: 50,
    },
    description: {
        type: String,
        required: true,
        minLength: 20,
        maxLength: 50,
    },
    images: {
        type: [{
            type: String,
        }],
        validate: {
            validator: images => images.length <= 5,
            message: "A product can have atmost 5 images"
        }
    },
    // sizes -> Array of objects
    sizes: [
        {
            size: {
                type: String,
                enum: ['XS', "S", "L", "M", "XL", "XXL"],
                required: true,
            },
            stocks: {
                type: Number,
                default: 0,
                required: true,
                min: 0
            }
        }
    ],
    // price -> Object of Object
    price: {
        amount: {
            type: Number,
            required: true,
        },
        currency: {
            type: String,
            enum: ["INR", "USD"],
            default: "INR"
        }
    },
    seller: {
        type: mongoose.Types.ObjectId,
        ref: "users",
        required: true
    },
    published: {
        type: Boolean,
        default: false
    }
})


const productModel = new mongoose.model('products', productSchema)

export default productModel