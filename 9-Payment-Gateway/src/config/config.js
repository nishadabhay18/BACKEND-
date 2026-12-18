import dotenv from 'dotenv'

dotenv.config()

export const config = {
    MONGO_URI: process.env.MONGO_URI,
    RAZORPAY_API_KEY: process.env.RAZORPAY_API_KEY,
    RAZORPAY_SECRET_KEY: process.env.RAZORPAY_SECRET_KEY
}