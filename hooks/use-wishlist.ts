"use client"

import { useState, useEffect } from "react"
import { api, type Product } from "@/lib/api"
import { useAuth } from "@/contexts/auth-context"

export function useWishlist() {
  const { isAuthenticated } = useAuth()
  const [wishlist, setWishlist] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (isAuthenticated) {
      fetchWishlist()
    } else {
      setWishlist([])
      setIsLoading(false)
    }
  }, [isAuthenticated])

  const fetchWishlist = async () => {
    try {
      setIsLoading(true)
      const response = await api.getWishlist()
      setWishlist(response.wishlist)
    } catch (error) {
      console.error("Failed to fetch wishlist:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const addToWishlist = async (productId: string) => {
    if (!isAuthenticated) {
      throw new Error("Please login to add items to wishlist")
    }

    try {
      await api.addToWishlist(productId)
      await fetchWishlist() // Refresh wishlist
    } catch (error) {
      throw error
    }
  }

  const removeFromWishlist = async (productId: string) => {
    if (!isAuthenticated) {
      throw new Error("Please login to manage wishlist")
    }

    try {
      await api.removeFromWishlist(productId)
      await fetchWishlist() // Refresh wishlist
    } catch (error) {
      throw error
    }
  }

  const isInWishlist = (productId: string) => {
    return wishlist.some((product) => product._id === productId)
  }

  const toggleWishlist = async (productId: string) => {
    if (isInWishlist(productId)) {
      await removeFromWishlist(productId)
    } else {
      await addToWishlist(productId)
    }
  }

  return {
    wishlist,
    isLoading,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
    wishlistCount: wishlist.length,
  }
}
