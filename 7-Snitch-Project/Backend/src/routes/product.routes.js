import express from 'express'
import { authenticate, authenticateSeller } from '../middlewares/authMiddleware.js'
import multer from 'multer'
import { createProductValidation, unlistProductValidator, listProductValidator } from '../validators/product.validators.js'
import { createProductController, listAllProducts, listAllProductsToSeller, unlistProduct, listProduct } from '../controllers/product.controller.js'

const router = express.Router()

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        files: 5,
        fileSize: 1 * 1024 * 1024, // 1MB
    }
})


/**
 * @method POST
 * @route /api/products/
 * @description creates the product and save its data into the DB, images will be store on imagekit.
 * @access seller
 * req.body=>{title,description:price:{amount,currency},sizes:[{size,stock},{si–ze,stock}]}
 */
router.post('/', authenticate, authenticateSeller, upload.array('images'), createProductValidation, createProductController)


/**
 * @method GET
 * @route /api/product
 * @description Read all the published products from the DB
 * @access user
 */
router.get("/", authenticate, listAllProducts)


/**
 * @method GET
 * @route /api/product/seller
 * @description Read all the products from the DB
 * @access seller
 */
router.get("/seller", authenticate, authenticateSeller, listAllProductsToSeller)


/**
 * @method PATCH
 * @route /api/products/unlist/:id
 * @description Unlist a product by its ID
 * @access seller
 */
router.patch("/unlist/:id", authenticate, authenticateSeller, unlistProductValidator, unlistProduct)


/**
 * @method PATCH
 * @route /api/products/unlist/:id
 * @description list a product by its ID
 * @access seller
 */
router.patch("/list/:id", authenticate, authenticateSeller, listProductValidator, listProduct)


export default router