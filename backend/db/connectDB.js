import mongoose from 'mongoose'

export const connectDB = async() =>{
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI)//connected to mongodb using mongoose
        console.log(`MongoDB Connected: ${conn.connection.host}`)// log the host of the connected database
    } catch (error) {
        process.exit(1)// 1 is failure, 0 status code is success
    }
}