
import express from 'express'
import { connectDB } from './db/connectDB.js'
import dotenv from 'dotenv'
import appRoutes from './routes/auth.route.js'
import cookieParser from 'cookie-parser'
import path from "path";
import cors from 'cors'

dotenv.config()
const PORT = process.env.PORT
const app = express()
const __dirname = path.resolve();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json())// middleware to parse incoming JSON requests:req.body
app.use(cookieParser())

// homepage endpoint
app.get('/',(req,res)=>{
    res.send('Hello World')
})

app.use('/api/auth',appRoutes)// api/auth is the endpoint for authentication routes

// if (process.env.NODE_ENV === "production") {
// 	app.use(express.static(path.join(__dirname, "/frontend/dist")));

// 	app.get("*", (req, res) => {
// 		res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
// 	});
// }

app.listen(PORT,()=>{
    connectDB()
    console.log("Server is running on port: ", PORT)
})