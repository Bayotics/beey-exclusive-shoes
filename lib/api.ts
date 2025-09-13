const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

export interface Product {
  _id: string
  name: string
  description: string
  price: number
  images: string[]
  category: string
  brand: string
  sizes: string[]
  colors: string[]
  stock: number
  ratings: {
    average: number
    count: number
  }
  createdAt: string
  updatedAt: string
}

export interface Review {
  _id: string
  user: {
    _id: string
    firstName: string
    lastName: string
  }
  product: string
  rating: number
  comment: string
  createdAt: string
}

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: "user" | "admin"
}

export interface AuthResponse {
  message: string
  token: string
  user: User
}

class ApiClient {
  private getAuthHeaders() {
    const token = localStorage.getItem("token")
    return token ? { Authorization: `Bearer ${token}` } : {}
  }

  // Auth methods
  async register(userData: {
    email: string
    password: string
    firstName: string
    lastName: string
  }): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || "Registration failed")
    }

    return response.json()
  }

  async login(credentials: { email: string; password: string }): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || "Login failed")
    }

    return response.json()
  }

  async getCurrentUser(): Promise<{ user: User }> {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) {
      throw new Error("Failed to get user")
    }

    return response.json()
  }

  // Product methods
  async getProducts(params?: {
    page?: number
    limit?: number
    category?: string
    search?: string
    sortBy?: string
    sortOrder?: "asc" | "desc"
  }): Promise<{
    products: Product[]
    totalPages: number
    currentPage: number
    total: number
  }> {
    const searchParams = new URLSearchParams()
    if (params?.page) searchParams.append("page", params.page.toString())
    if (params?.limit) searchParams.append("limit", params.limit.toString())
    if (params?.category) searchParams.append("category", params.category)
    if (params?.search) searchParams.append("search", params.search)
    if (params?.sortBy) searchParams.append("sortBy", params.sortBy)
    if (params?.sortOrder) searchParams.append("sortOrder", params.sortOrder)

    const response = await fetch(`${API_BASE_URL}/products?${searchParams}`)

    if (!response.ok) {
      throw new Error("Failed to fetch products")
    }

    return response.json()
  }

  async getProduct(id: string): Promise<{ product: Product; reviews: Review[] }> {
    const response = await fetch(`${API_BASE_URL}/products/${id}`)

    if (!response.ok) {
      throw new Error("Failed to fetch product")
    }

    return response.json()
  }

  async createProduct(productData: Omit<Product, "_id" | "createdAt" | "updatedAt" | "ratings">): Promise<Product> {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...this.getAuthHeaders(),
      },
      body: JSON.stringify(productData),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || "Failed to create product")
    }

    return response.json()
  }

  // Review methods
  async createReview(reviewData: { productId: string; rating: number; comment: string }): Promise<Review> {
    const response = await fetch(`${API_BASE_URL}/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...this.getAuthHeaders(),
      },
      body: JSON.stringify(reviewData),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || "Failed to create review")
    }

    return response.json()
  }

  // Wishlist methods
  async getWishlist(): Promise<{ wishlist: Product[] }> {
    const response = await fetch(`${API_BASE_URL}/wishlist`, {
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) {
      throw new Error("Failed to fetch wishlist")
    }

    return response.json()
  }

  async addToWishlist(productId: string): Promise<{ message: string }> {
    const response = await fetch(`${API_BASE_URL}/wishlist/${productId}`, {
      method: "POST",
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || "Failed to add to wishlist")
    }

    return response.json()
  }

  async removeFromWishlist(productId: string): Promise<{ message: string }> {
    const response = await fetch(`${API_BASE_URL}/wishlist/${productId}`, {
      method: "DELETE",
      headers: this.getAuthHeaders(),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || "Failed to remove from wishlist")
    }

    return response.json()
  }
}

export const api = new ApiClient()
