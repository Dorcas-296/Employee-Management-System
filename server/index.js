import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.js'
import activitiesRoutes from './routes/activities.js'
import connectDB from './config/db.js'
import dotenv from 'dotenv'

dotenv.config();
connectDB()
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes)
app.use("/api/activities", activitiesRoutes)

const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
