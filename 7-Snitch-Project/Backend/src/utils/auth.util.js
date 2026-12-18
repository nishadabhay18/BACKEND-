import jwt from 'jsonwebtoken'
import config from '../config/env.js'


// Create Access Token
export const createAccessToken = ({ userId, role }) => {
    const accessToken = jwt.sign({
        userId, role
    }, config.ACCESS_SECRET_TOKEN, { expiresIn: "15m" })

    return accessToken
}


// Read Access Token
export const readAccessToken = (accessToken) => {
    return jwt.verify(accessToken, config.ACCESS_SECRET_TOKEN)
}


// Create Refresh Token
export const createRefreshToken = ({ userId, role }) => {
    const refreshToken = jwt.sign({
        userId, role
    }, config.REFRESH_SECRET_TOKEN, { expiresIn: "7d" })

    return refreshToken
}


// Read Refresh Token
export const readRefreshToken = (refreshToken) => {
    return jwt.verify(refreshToken, config.REFRESH_SECRET_TOKEN)
}