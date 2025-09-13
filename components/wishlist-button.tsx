"use client"

import type React from "react"

import { useState } from "react"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useWishlist } from "@/hooks/use-wishlist"
import { useAuth } from "@/contexts/auth-context"
import { cn } from "@/lib/utils"

interface WishlistButtonProps {
  productId: string
  variant?: "default" | "ghost" | "outline"
  size?: "default" | "sm" | "lg" | "icon"
  className?: string
}

export function WishlistButton({ productId, variant = "ghost", size = "icon", className }: WishlistButtonProps) {
  const { isAuthenticated } = useAuth()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const [isLoading, setIsLoading] = useState(false)

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (!isAuthenticated) {
      alert("Please login to add items to your wishlist")
      return
    }

    setIsLoading(true)
    try {
      await toggleWishlist(productId)
    } catch (error: any) {
      alert(error.message || "Failed to update wishlist")
    } finally {
      setIsLoading(false)
    }
  }

  const isWishlisted = isInWishlist(productId)

  return (
    <Button variant={variant} size={size} onClick={handleClick} disabled={isLoading} className={cn(className)}>
      <Heart className={cn("h-4 w-4", isWishlisted && "fill-red-500 text-red-500")} />
      {size !== "icon" && <span className="ml-2">{isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}</span>}
    </Button>
  )
}
