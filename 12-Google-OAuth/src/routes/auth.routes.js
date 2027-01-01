import express from 'express'
import passport, { session } from 'passport'
import userModel from '../models/user.model.js'
import jwt from 'jsonwebtoken'

const router = express.Router()

/**
 * @method GET
 * @route /api/auth/google
 * @desc Initiates the Google OAuth flow (redirects to Google)
 * @access Public
 */
router.get('/google',
    passport.authenticate('google', {
        scope: ['email', 'profile'],
        session: false,  // token based authentication not session based
        prompt: 'select_account',
    })
)


// Callback route that Google will redirect to after authentication
router.get('/google/callback',
    passport.authenticate('google', {
        session: false,
        failureRedirect: '/',
    }),
    async (req, res) => {
        const user = req.user
        const email = user.emails[0].value

        const isUserExists = await userModel.findOne({ email })

        // Handle Login
        if (isUserExists) {
            const token = jwt.sign({ id: isUserExists._id }, process.env.JWT_SECRET, { expiresIn: '1h' })
            return res.status(200).json({ token })
        } 

        // Handle Register
        const newUser = await userModel.create({
            fullname: user.displayName,
            email,
            googleId: user.id,
        })

        const token = jwt.sign({ id: isUserExists._id }, process.env.JWT_SECRET, { expiresIn: '1h' })
        return res.status(200).json({ token, newUser })
    }
)

export default router

