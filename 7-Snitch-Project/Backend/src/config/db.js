import mongoose from 'mongoose'
import config from './env.js'

const connectToDB = async () => {
    try {
        await mongoose.connect(config.MONGO_URI)
        console.log('Database connected with Server')
    } catch (err) {
        console.log('Error while connecting with Server', err)
    }
}

export default connectToDB 