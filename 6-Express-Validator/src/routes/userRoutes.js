import express from 'express'
import { registerController } from '../controllers/userController.js'
import { registerValidation } from '../validator/userValidator.js'


const router = express.Router()

router.post('/register', registerValidation, registerController)

export default router


