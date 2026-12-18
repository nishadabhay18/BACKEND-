import express from 'express'
import { authenticate } from '../middlewares/authMiddleware.js'
import { addToCart, getCart } from '../controllers/cart.controller.js'

const router = express.Router()

router.post('/' , authenticate, addToCart)

router.get('/', authenticate, getCart)

export default router