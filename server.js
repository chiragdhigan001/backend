import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.routes.js'
import userRoutes from './routes/user.routes.js'
import cookieParser from 'cookie-parser';




dotenv.config()
connectDB()



const app = express();

app.use(express.json())
app.use(cookieParser())


const port = process.env.PORT || 5000;

app.get('/', (req,res) => {
  res.send('Hello World!');
})


app.use('/api/auth', authRoutes)
app.use('/api/users', userRoutes)

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})