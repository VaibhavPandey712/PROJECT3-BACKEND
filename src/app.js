import express from "express"
import cors from "cors"
import authRoutes from "./routes/auth.route.js"
import cookieParser from "cookie-parser"
import postRoutes from "./routes/post.route.js"

const app = express()

app.use(cors({
  origin: "https://project3-backend-mn6l.onrender.com",
  credentials: true
}))
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth", authRoutes);
app.use("/api/post", postRoutes);

export default app;
