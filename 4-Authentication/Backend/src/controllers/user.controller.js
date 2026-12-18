import userModel from "../models/user.model.js"
import bcrypt from "bcrypt"
import { generateToken, verifyAccessToken, verifyRefreshToken } from "../utils/auth.js"

// Register user controller
const registerUser = async (req, res) => {
    const { name, email, password } = req.body

    const isEmailExists = await userModel.findOne({ email })

    if (isEmailExists) {
        return res.status(400).json({
            message: "User already exists "
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await userModel.create({
        name, email, password: hashedPassword
    })

    const { accessToken, refreshToken } = await generateToken({ userId: user._id })

    user.refreshToken = refreshToken
    await user.save()

    // JavaScript cannot read that cookie from client side when we give httpOnly:true
    res.cookie("refreshToken", refreshToken, {
        httpOnly: true
    })

    res.status(201).json({
        message: "User registered successfully",
        data: {
            user: {
                name: user.name,
                email: user.email,
            }
        },
        accessToken 
    })
}

// Get-me User Controller
const getMeUser = async (req, res) => {
    const accessToken = req.headers.authorization?.split(" ")[1]

    if (!accessToken) {
        return res.status(401).json({
            message: "Unauthorized access token not found"
        })
    }

    try {
        const decoded = verifyAccessToken(accessToken)

        const user = await userModel.findById(decoded.id)

        res.status(200).json({
            message: "User fetched successfully",
            data: {
                user: {
                    name: user.name,
                    email: user.email,
                }
            }

        })
    }
    catch (err) {
        return res.status(401).json({
            message: "Unauthorized expired or invalid token"
        })
    }
}

// Refresh User Tokens Controller
const refreshUserTokens = async (req, res) => {
    const refreshToken = req.cookies.refreshToken

    if (!refreshToken) {
        return res.status(401).json({
            message: "Unauthorized refresh token is not found"
        })
    }

    try {
        const decoded = verifyRefreshToken(refreshToken)

        const user = await userModel.findById(decoded.id)

        if (refreshToken !== user.refreshToken) {
            user.refreshToken = null
            await user.save()

            return res.status(401).json({
                message: "Unauthorized refresh token mismatch"
            })
        }

        const { accessToken, refreshToken: newRefreshToken } = await generateToken({ userId: user._id })

        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true
        })

        user.refreshToken = newRefreshToken
        await user.save()

        res.status(200).json({
            message: "Tokens refreshed successfully",
            accessToken
        })
    }
    catch (err) {
        return res.status(401).json({
            message: "Expired refresh token"
        })
    }
}

export default { registerUser, getMeUser, refreshUserTokens }