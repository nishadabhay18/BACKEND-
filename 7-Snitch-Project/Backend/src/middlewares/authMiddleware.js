import { readAccessToken } from "../utils/auth.util.js"


export function authenticate(req, res, next) {

    const accessToken = req.headers.authorization?.split(" ")[1]

    if (!accessToken) {
        return res.status(400).json({
            message: "Access token not found in the request header"
        })
    }

    try {
        const decoded = readAccessToken(accessToken)

        req.user = decoded // now req.user has userId and role

        next()

    } catch (err) {
        res.status(401).json({
            message: "Invalid or expired access token"
        })

    }
}


export const authenticateSeller = async (req, res, next) => {
    
    if (req.user.role !== 'seller') {
        return res.status(403).json({
            message: "Not an authorized user"
        })
    }

    next()
}