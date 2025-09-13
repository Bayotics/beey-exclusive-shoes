import express, { type Request, type Response } from "express"
import Product from "../models/Product"
import Review from "../models/Review"
import { authenticateToken, requireAdmin, type AuthRequest } from "../middleware/auth"

const router = express.Router()

// Get all products
router.get("/", async (req: Request, res: Response): Promise<void> => {
  try {
    const { page = 1, limit = 12, category, search, sortBy = "createdAt", sortOrder = "desc" } = req.query

    const query: any = {}

    if (category) {
      query.category = category
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { brand: { $regex: search, $options: "i" } },
      ]
    }

    const products = await Product.find(query)
      .sort({ [sortBy as string]: sortOrder === "desc" ? -1 : 1 })
      .limit(Number(limit) * 1)
      .skip((Number(page) - 1) * Number(limit))

    const total = await Product.countDocuments(query)

    res.json({
      products,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      total,
    })
  } catch (error) {
    res.status(500).json({ message: "Server error", error })
  }
})

// Get single product
router.get("/:id", async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) {
      res.status(404).json({ message: "Product not found" })
      return
    }

    // Get reviews for this product
    const reviews = await Review.find({ product: req.params.id })
      .populate("user", "firstName lastName")
      .sort({ createdAt: -1 })

    res.json({ product, reviews })
  } catch (error) {
    res.status(500).json({ message: "Server error", error })
  }
})

// Create product (Admin only)
router.post("/", authenticateToken, requireAdmin, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const product = new Product(req.body)
    await product.save()
    res.status(201).json({ message: "Product created successfully", product })
  } catch (error) {
    res.status(500).json({ message: "Server error", error })
  }
})

// Update product (Admin only)
router.put("/:id", authenticateToken, requireAdmin, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!product) {
      res.status(404).json({ message: "Product not found" })
      return
    }
    res.json({ message: "Product updated successfully", product })
  } catch (error) {
    res.status(500).json({ message: "Server error", error })
  }
})

// Delete product (Admin only)
router.delete("/:id", authenticateToken, requireAdmin, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) {
      res.status(404).json({ message: "Product not found" })
      return
    }
    res.json({ message: "Product deleted successfully" })
  } catch (error) {
    res.status(500).json({ message: "Server error", error })
  }
})

export default router
