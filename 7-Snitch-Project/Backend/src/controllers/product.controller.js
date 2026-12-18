import productModel from "../models/product.model.js";
import { uploadFile } from "../services/storage.service.js";


export const createProductController = async (req, res) => {

    console.log(req.body)
    console.log(req.files)

    let filesUrls = []

    for (let i = 0; i < req.files.length; i++) {
        const response = await uploadFile({
            buffer: req.files[i].buffer,
            files: req.files[i].originalname
        })

        filesUrls.push(response.url)
    }

    console.log(filesUrls)

    const product = await productModel.create({
        title: req.body.title,
        description: req.body.description,
        price: {
            amount: req.body.price.amount,
            currency: req.body.price.currency
        },
        sizes: req.body.sizes,
        images: filesUrls,
        seller: req.user.userId
    })

    res.status(201).json({
        message: "Product created successfully",
        product
    })
}


export const listAllProducts = async (req, res) => {

    const products = await productModel.find({ published: true })

    return res.status(200).json({
        message: "Products data fetched successfully",
        products
    })
}


export const listAllProductsToSeller = async (req, res) => {

    const products = await productModel.find({})

    return res.status(200).json({
        message: "Products data fetched successfully",
        products
    })
}


export const unlistProduct = async (req, res) => {

    const { id } = req.params

    const product = await productModel.findById(id)

    if (!product) {
        return res.status(404).json({
            message: "Product not found by id"
        })
    }

    await productModel.findByIdAndUpdate(id, { published: false })

    res.status(200).json({
        message: "Product unpublished successfully"
    })
}


export const listProduct = async (req, res) => {

    const { id } = req.params

    const product = await productModel.findById(id)

    if (!product) {
        return res.status(404).json({
            message: "Product not found by id"
        })
    }

    await productModel.findByIdAndUpdate(id, { published: true })

    res.status(200).json({
        message: "Product published successfully"
    })
}