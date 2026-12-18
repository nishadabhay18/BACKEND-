import express from 'express'
import productModel from '../models/product.model.js'
import razorpayInstance from '../config/razorpay.js'
import { validatePaymentVerification } from 'razorpay/dist/utils/razorpay-utils.js'
import { config } from 'dotenv'
import paymentModel from '../models/payment.model.js'

const router = express.Router()

/**
 * @method POST
 * @route /api/payments/:productId/order
 * @description Create an order for specified product with razorpay
 */

/**
 * Step 1: User selects a product
The frontend sends the product ID to your backend.

Step 2: Find the product
MongoDB searches for the product using findById().

Step 3: Create a Razorpay order
Your backend asks Razorpay to create an order for the product's price.

Step 4: Save payment details
Your backend stores the order ID, product ID, amount and pending status in MongoDB.

Step 5: Send the response
The frontend receives the order details and Razorpay key ID to open the checkout.
 */

router.post('/:productId/order', async (req, res) => {
    try {
        const { productId } = req.params

        const product = await productModel.findById(productId)

        if (!product) {
            return res.status(404).json({
                message: 'Product not found',
            })
        }

        const order = await razorpayInstance.orders.create({
            amount: product.price.amount * 100, // Razorpay expects the amount in the smallest currency unit, so ₹500 becomes 50000 paise.
            currency: product.price.currency,
            receipt: `order_rcptid_${productId}`,
            notes: {
                productId: productId,
                productTitle: product.title,
            }
        })

        const payment = (await paymentModel.create({ // a pending record that ties order → product → user
            orderId: order.id,
            productId: productId,
            amount: product.price.amount,
            currency: product.price.currency,
            status: 'pending',
        })).toObject()

        return res.status(201).json({ // send the browser only what checkout needs
            ...payment,
            keyId: process.env.RAZORPAY_API_KEY
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: 'Failed to create payment order',
        })
    }
})



/**
 * @method POST
 * @route /api/payments/verify
 * @description Verify the payment for the specified product with razorpay
 */

/**
 * Step 1: Receive payment details
Receive orderId, paymentId and signature from the frontend.

Step 2: Validate the input
If any required value is missing, return a 400 error.

Step 3: Find the pending payment
Find the matching order in MongoDB with status pending.

Step 4: Verify the signature
Use Razorpay's verification utility and your secret key to check authenticity.

Step 5: Update the payment
If valid, update the payment status to completed.
 */

router.post('/verify', async (req, res) => {
    try {
        const { orderId, paymentId, signature } = req.body

        if (!orderId || !paymentId || !signature) {
            return res.status(400).json({
                message: 'Missing payment verification details',
            })
        }

        const payment = await paymentModel.findOne({
            orderId: orderId,
            status: 'pending',
        })

        if (!payment) {
            return res.status(404).json({
                message: 'Payment not found or already verified',
            })
        }

        const isValid = validatePaymentVerification({
            order_id: orderId,
            payment_id: paymentId,
        }, signature, process.env.RAZORPAY_SECRET_KEY)

        if (!isValid) {
            return res.status(400).json({
                message: 'Invalid payment verification',
            })
        }

        await paymentModel.updateOne(
            { _id: payment._id, status: 'pending' },
            {
                $set: {
                    status: 'completed',
                    paymentId: paymentId,
                    signature: signature,
                }
            }
        )

        return res.status(200).json({
            message: 'Payment verified successfully',
        })

    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: 'Payment verification failed',
        })
    }

})

export default router
