import { body, validationResult } from 'express-validator'


// Register Validation of req.body 
export const registerValidation = [
    body('email')
        .exists().withMessage("Email is required").bail()
        .trim()
        .isEmail().withMessage("Enter valid email address"),

    body('name')
        .exists().withMessage("Name is required").bail()
        .isString().withMessage("Name must be in String")
        .trim()
        .isLength({ min: 2, max: 50 }).withMessage("Name must be in between 2 to 50 characters long"),

    body('password')
        .exists().withMessage("Password is required").bail()
        .isString().withMessage("Password must be a String")
        .trim()
        .isLength({ min: 4 }).withMessage("Password must be at least 6 characters long"),

    (req, res, next) => {
        const errors = validationResult(req)

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Bad request",
                errors: errors.array()
            })
        }

        next()
    }
]


// Login Validation of req.body 
export const loginValidation = [
    body('email')
        .exists().withMessage("Email is required").bail()
        .trim()
        .isEmail().withMessage("Enter valid email address"),

    body('password')
        .exists().withMessage("Password is required").bail()
        .isString().withMessage("Password must be a String")
        .trim()
        .isLength({ min: 4 }).withMessage("Password must be at least 6 characters long"),

    (req, res, next) => {
        const errors = validationResult(req)

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Bad request",
                errors: errors.array()
            })
        }

        next()
    }
] 