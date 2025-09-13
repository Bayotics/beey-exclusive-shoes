"use client"

import { useState, useEffect } from "react"
import { CartManager, type CartItem } from "@/lib/cart"

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Load cart from localStorage on mount
    setCart(CartManager.getCart())
    setIsLoading(false)

    // Listen for cart updates
    const handleCartUpdate = () => {
      setCart(CartManager.getCart())
    }

    window.addEventListener("cartUpdated", handleCartUpdate)
    return () => window.removeEventListener("cartUpdated", handleCartUpdate)
  }, [])

  const addToCart = (item: Omit<CartItem, "quantity"> & { quantity?: number }) => {
    CartManager.addToCart(item)
  }

  const removeFromCart = (productId: string, size: string, color: string) => {
    CartManager.removeFromCart(productId, size, color)
  }

  const updateQuantity = (productId: string, size: string, color: string, quantity: number) => {
    CartManager.updateQuantity(productId, size, color, quantity)
  }

  const clearCart = () => {
    CartManager.clearCart()
  }

  const getTotal = () => CartManager.getCartTotal()
  const getItemCount = () => CartManager.getCartItemCount()

  return {
    cart,
    isLoading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotal,
    getItemCount,
  }
}
