import express, { type Response } from "express"
import User from "../models/User"
import { authenticateToken, type AuthRequest } from "../middleware/auth"

const router = express.Router()

// Get user's wishlist
router.get("/", authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.user?._id).populate("wishlist")
    res.json({ wishlist: user?.wishlist || [] })
  } catch (error) {
    res.status(500).json({ message: "Server error", error })
  }
})

// Add to wishlist
router.post("/:productId", authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?._id
    const productId = req.params.productId

    const user = await User.findById(userId)
    if (!user) {
      res.status(404).json({ message: "User not found" })
      return
    }

    if (user.wishlist.includes(productId)) {
      res.status(400).json({ message: "Product already in wishlist" })
      return
    }

    user.wishlist.push(productId)
    await user.save()

    res.json({ message: "Product added to wishlist" })
  } catch (error) {
    res.status(500).json({ message: "Server error", error })
  }
})

// Remove from wishlist
router.delete("/:productId", authenticateToken, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?._id
    const productId = req.params.productId

    const user = await User.findById(userId)
    if (!user) {
      res.status(404).json({ message: "User not found" })
      return
    }

    user.wishlist = user.wishlist.filter((id) => id.toString() !== productId)
    await user.save()

    res.json({ message: "Product removed from wishlist" })
  } catch (error) {
    res.status(500).json({ message: "Server error", error })
  }
})

export default router
