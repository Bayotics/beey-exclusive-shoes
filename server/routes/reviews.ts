import express, { type Request, type Response } from "express"
import Review from "../models/Review"
import Product from "../models/Product"
import { authenticateToken, type AuthRequest } from "../middleware/auth"

const router = express.Router()

// Create review
router.post("/", authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { productId, rating, comment } = req.body
    const userId = req.user?._id

    // Check if user already reviewed this product
    const existingReview = await Review.findOne({ user: userId, product: productId })
    if (existingReview) {
      res.status(400).json({ message: "You have already reviewed this product" })
      return
    }

    // Create review
    const review = new Review({
      user: userId,
      product: productId,
      rating,
      comment,
    })

    await review.save()

    // Update product ratings
    const reviews = await Review.find({ product: productId })
    const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length

    await Product.findByIdAndUpdate(productId, {
      "ratings.average": averageRating,
      "ratings.count": reviews.length,
    })

    await review.populate("user", "firstName lastName")

    res.status(201).json({ message: "Review created successfully", review })
  } catch (error) {
    res.status(500).json({ message: "Server error", error })
  }
})

// Get reviews for a product
router.get("/product/:productId", async (req: Request, res: Response): Promise<void> => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate("user", "firstName lastName")
      .sort({ createdAt: -1 })

    res.json({ reviews })
  } catch (error) {
    res.status(500).json({ message: "Server error", error })
  }
})

export default router
