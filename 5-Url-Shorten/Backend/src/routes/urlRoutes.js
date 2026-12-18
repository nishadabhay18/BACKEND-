import express from 'express'
import urlModel from '../models/url.model.js'
import generateCode from '../utils/generateCode.js'

const router = express.Router()

/**
 * @Post /api/url
 */

router.post('/', async (req, res) => {
    const { url } = req.body

    if (!url) {
        return res.status(400).json({
            message: "Please enter a URL"
        })
    }

    if ((url.startsWith("https://") == false) && (url.startsWith("http://") == false)) {
        return res.status(400).json({
            message: "Please enter a valid URL"
        })
    }

    if (url.length > 2048) {
        return res.status(400).json({
            message: "URL is too long"
        })
    }

    const code = generateCode();

    const newUrl = await urlModel.create({
        originalUrl: url,
        shortCode: code,
    })

    return res.status(201).json({
        message: "URL shortened successfully",
        data: {
            originalUrl: newUrl.originalUrl,
            shortCode: newUrl.shortCode,
        }
    })
})


/**
 * @GET /api/url
 */
router.get("/", async function (req, res) {

    const urls = await urlModel.find()

    return res.status(200).json({
        message: "URLs fetched successfully",
        data: {
            urls
        }
    })

})

router.delete('/:id', async (req, res) => {

    const { id } = req.params

    const url = await urlModel.findById(id)

    if (!url) {
        return res.status(404).json({
            message: "URL not found"
        })
    }

    await urlModel.findByIdAndDelete(id)

    res.json(200).json({
        message: "URL deleted successfully",
        url
    })
})

export default router
