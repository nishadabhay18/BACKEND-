import express from 'express'
import passport from '../config/passport.js'
import morgan from 'morgan'
import authRoutes from '../routes/auth.routes.js'


const app = express()

app.use(express.json())
app.use(morgan('dev'))

app.use(passport.initialize());

app.use('api/auth', authRoutes)

export default app