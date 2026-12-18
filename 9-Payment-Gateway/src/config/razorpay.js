import Razorpay from 'razorpay'
import { config } from './config.js'

const razorpayInstance = new Razorpay({
    key_id: config.RAZORPAY_API_KEY,
    key_secret: config.RAZORPAY_SECRET_KEY
})

export default razorpayInstance