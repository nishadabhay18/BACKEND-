import { body, param, validationResult } from 'express-validator'


export const createProductValidation = [
    body('title')
        .exists().withMessage("Title is required").bail()
        .isString().withMessage('Title must be in Stirng').bail()
        .trim()
        .isLength({ min: 2, max: 50 }).withMessage("Title length must be in between 2 to 50 characters").bail()
        .isAlpha("en-US", { ignore: ' -' }).withMessage('Title can only have english lower and upper case characters'),

    body('description')
        .exists().withMessage('Description is required').bail()
        .isString().withMessage("Description must be in String").bail()
        .trim()
        .isLength({ min: 20, max: 500 }).withMessage('Description length must be in between 20 to 500 characters'),

    body('price.amount')
        .exists().withMessage('Amount is required').bail()
        .isFloat({ min: 0 }).withMessage('Price Amount must be in float'),

    body('price.currency')
        .exists().withMessage('Price currency is required').bail()
        .isString().withMessage('Currency must be in String').bail()
        .isIn(['INR', 'USD']).withMessage('Currency either be USD or INR'),

    body('sizes')
        .exists().withMessage('Sizes is required').bail()
        .isArray().withMessage('Sizes must be an array of objects').bail(),

    body("sizes.*.size")
        .exists().withMessage("size must be present in every entry of sizes array").bail()
        .isString().withMessage("size must be a string value").bail()
        .trim()
        .isIn(["XS", "S", "M", "L", "XL", "XXL"]).withMessage("size can be one of these XS, S, M, L, XL, XXL."),

    body("sizes.*.stock")
        .exists().withMessage("stock must be present in every entry of the sizes array").bail()
        .isInt({ min: 0 }).withMessage("Stock must be a integer value"),

    (req, res, next) => {
        const errors = validationResult(req)

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "invalid Request",
                errors: errors.array()
            })
        }

        next()

    }
]


export const unlistProductValidator = [
    param('id')
        .exists().withMessage('Product Id is required in req.params').bail()
        .isMongoId().withMessage('Product Id must be valid mongo object Id'),

    (req, res, next) => {
        const errors = validationResult(req)

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "invalid Data",
                errors: errors.array()
            })
        }

        next()
    }
]


export const listProductValidator = [
    param('id')
        .exists().withMessage('Product Id is required in req.params').bail()
        .isMongoId().withMessage('Product Id must be valid mongo object Id'),

    (req, res, next) => {
        const errors = validationResult(req)

        if (!errors.isEmpty()) {
            return res.status(400).json({
                message: "invalid Data",
                errors: errors.array()
            })
        }

        next()
    }
]