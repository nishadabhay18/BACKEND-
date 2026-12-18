import userModel from '../models/authModel.js'
import { createAccessToken, createRefreshToken, readRefreshToken } from '../utils/auth.util.js'
import bcrypt from 'bcryptjs'

/**
 * @POST /api/auth/register
 */
export const registerController = async (req, res) => {
    try {
        const { name, email, password } = req.body

        const isEmailExists = await userModel.findOne({ email })

        if (isEmailExists) {
            return res.status(400).json({
                message: "User exists with this credentials",
                errors: [
                    {
                        path: "email",
                        msg: "User exists with this email address"
                    }
                ]
            })
        }

        const hashPassword = await bcrypt.hash(password, 12)

        const user = await userModel.create({
            email, name, password: hashPassword, role: "user"
        })

        const accessToken = createAccessToken({
            userId: user._id, role: user.role
        })

        const refreshToken = createRefreshToken({
            userId: user._id, role: user.role
        })

        await userModel.findByIdAndUpdate(user._id, { refreshToken })

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true
        })

        res.status(201).json({
            message: "User Registered Successfully",
            data: {
                user: {
                    email: user.email,
                    name: user.name,
                    id: user._id
                },
                accessToken
            }
        })
    }
    catch (err) {
        return res.status(500).json({
            message: "Internal Server Error",
            err
        })
    }
}


/**
 * @POST /api/auth/login
 */
export const loginController = async (req, res) => {

    try {
        const { email, password } = req.body

        const user = await userModel.findOne({ email })

        if (!user) {
            return res.status(400).json({
                message: "Invalid email and password",
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            return res.status(400).json({
                message: "Invalid email and password",
            })
        }

        const accessToken = createAccessToken({ userId: user._id, role: user.role })

        const refreshToken = createRefreshToken({ userId: user._id, role: user.role })

        await userModel.findByIdAndUpdate(user._id, { refreshToken })

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true
        })

        res.status(200).json({
            message: "User loggedIn successfully",
            data: {
                data: {
                    user: {
                        id: user._id,
                        email: user.email,
                        name: user.name
                    },
                    accessToken
                }
            }
        })
    }
    catch (err) {
        return res.status(500).json({
            message: "Internal Server Error",
            err
        })
    }
}


/**
 * @POST /api/auth/refresh
 */
export async function refresh(req, res) {

    const refreshToken = req.cookies.refreshToken

    if (!refreshToken) {
        return res.status(401).json({
            message: "Refresh token is required."
        })
    }

    try {

        const decoded = readRefreshToken(refreshToken)

        const { userId, role } = decoded

        const user = await userModel.findById(userId)

        if (refreshToken != user.refreshToken) {
            await userModel.findByIdAndUpdate(user._id, {
                refreshToken: null
            })

            return res.status(401).json({
                message: "Refresh token mismatch"
            })
        }

        const accessToken = createAccessToken({
            userId, role
        })

        const newRefreshToken = createRefreshToken({
            userId, role
        })

        await userModel.findByIdAndUpdate(user._id, {
            refreshToken: newRefreshToken
        })

        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true
        })

        res.status(200).json({
            message: "Tokens rotated successfully.",
            data: {
                user: {
                    email: user.email,
                    name: user.name,
                    id: user._id
                },
                accessToken
            }
        })

    } catch (err) {
        return res.status(401).json({
            message: "Invalid refresh Token"
        })
    }
}


/**
 * @GET /api/auth/logout
 * @authenitcateUser used to check that only loggedIn user can access the protected routes
 */
export async function getMe(req, res) {

    const { userId, role } = req.user

    const user = await userModel.findById(userId)

    res.status(200).json({
        message: "User data fetch successfully",
        data: {
            user: {
                email: user.email,
                name: user.name,
                id: user._id
            }
        }
    })

}