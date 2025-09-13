import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./config/database"

// Import routes
import authRoutes from "./routes/auth"
import productRoutes from "./routes/products"
import reviewRoutes from "./routes/reviews"
import wishlistRoutes from "./routes/wishlist"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Connect to database
connectDB()

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/products", productRoutes)
app.use("/api/reviews", reviewRoutes)
app.use("/api/wishlist", wishlistRoutes)

// Health check
app.get("/api/health", (req, res) => {
  res.json({ message: "Server is running!" })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

export default app
