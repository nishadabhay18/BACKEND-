import { body, validationResult } from 'express-validator'

export const registerValidation = [

    body('email')
        .exists().withMessage("Email is required")
        .isEmail().withMessage('Email is invalid'),

    body('phone')
        .exists().withMessage("Phone no. is required")
        .isMobilePhone('en-IN').withMessage('Phone no. is invalid'),

    body("password")
        .exists().withMessage("Password is Required")
        .trim()
        .isLength({ min: 6 })
        .withMessage("Password at least 6 Characters long"),

    (req, res, next) => {

        const errors = validationResult(req)

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "Invalid request",
                errors: errors.array()
            })
        }

        next()
    }

]