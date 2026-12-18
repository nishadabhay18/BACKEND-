const express=require('express')
const userRoutes=require('../src/routes/user.routes.js')

const app=express()
app.use(express.json())

app.use('/users', userRoutes)

module.exports=app