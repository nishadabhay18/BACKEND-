import express from 'express'
import { getMe, loginController, refresh, registerController } from '../controllers/authController.js'
import { loginValidation, registerValidation } from '../validators/authValidators.js'
import { authenticate } from '../middlewares/authMiddleware.js'

const router = express.Router()

router.post('/register', registerValidation , registerController)

router.post('/login', loginValidation, loginController)

router.post('/refresh', refresh)

router.get('/me', authenticate , getMe)

export default router