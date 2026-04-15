import express from "express"
import cors from "cors"
import authRoutes from "./routes/auth.route.js"
import cookieParser from "cookie-parser"
import postRoutes from "./routes/post.route.js"

const app = express()

app.use(cors({
  origin: [
    "http://localhost:3000",
    "http://127.0.0.1:5500",
    "https://project3-frontend-4ovv.onrender.com"
  ],
  credentials: true
}));

app.use(express.json())
app.use(cookieParser())
app.use("/api/auth", authRoutes);
app.use("/api/post", postRoutes);

export default app;
