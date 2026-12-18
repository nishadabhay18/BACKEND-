import express from 'express'
import morgan from 'morgan';
import urlRoutes from '../routes/urlRoutes.js'
import urlModel from '../models/url.model.js';

const app = express()

app.use(morgan('dev'))
app.use(express.json())

app.use('/api/url', urlRoutes)

// redirect to original url
app.get('/:code', async (req, res) => {

    const { code } = req.params

    const url = await urlModel.findOne({
        shortCode: code
    })

    if (!url) {
        return res.status(404).json({
            message: "URL not found"
        })
    }

     res.redirect(302, url.originalUrl)

    await urlModel.findOneAndUpdate({
        shortCode: code
    }, {
        $inc: { clicks: 1 }
    })
})

export default app;

