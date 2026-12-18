import express from 'express'
import morgan from 'morgan'
import authRoutes from '../routes/authRoutes.js'
import productRoutes from '../routes/product.routes.js'
import cartRoutes from '../routes/cart.routes.js'

const app = express()


app.use(morgan('dev'))
app.use(express.json())


app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/cart', cartRoutes)


app.use('/', (req, res) => {
    console.log('test route')
    res.send("Test route working")
})

export default app