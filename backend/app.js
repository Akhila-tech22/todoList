import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js';
import userRoutes from './routes/userRoutes.js'
import { errorHandling  } from './middleware/errorHandling.js';
import cors from 'cors'
const app = express();
dotenv.config();
connectDB();


const PORT = process.env.PORT;
const allowedOrigins = ["http://localhost:5173"];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);


app.use(express.json())
app.use('/', userRoutes)
app.use(errorHandling )


app.listen(PORT, () => {
    console.log("server is running")
})