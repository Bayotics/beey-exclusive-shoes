"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { Star, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { WishlistButton } from "@/components/wishlist-button"
import type { Product } from "@/lib/api"
import { useCart } from "@/hooks/use-cart"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (product.sizes.length > 0 && product.colors.length > 0) {
      addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size: product.sizes[0],
        color: product.colors[0],
      })
    }
  }

  return (
    <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-md transition-all duration-300">
      <Link href={`/products/${product._id}`}>
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.images[0] || "/placeholder.svg?height=400&width=400&query=shoe"}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />

          <WishlistButton
            productId={product._id}
            className="absolute top-2 right-2 h-8 w-8 bg-background/80 hover:bg-background"
          />

          {/* Stock badge */}
          {product.stock === 0 && (
            <Badge variant="destructive" className="absolute top-2 left-2">
              Out of Stock
            </Badge>
          )}
        </div>

        <CardContent className="p-4">
          <div className="space-y-2">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="font-semibold text-sm line-clamp-2 text-balance">{product.name}</h3>
                <p className="text-sm text-muted-foreground">{product.brand}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">${product.price}</p>
              </div>
            </div>

            {/* Rating */}
            {product.ratings.count > 0 && (
              <div className="flex items-center space-x-1">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 ${
                        i < Math.floor(product.ratings.average)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">({product.ratings.count})</span>
              </div>
            )}

            {/* Available sizes */}
            <div className="flex flex-wrap gap-1">
              {product.sizes.slice(0, 4).map((size) => (
                <Badge key={size} variant="outline" className="text-xs">
                  {size}
                </Badge>
              ))}
              {product.sizes.length > 4 && (
                <Badge variant="outline" className="text-xs">
                  +{product.sizes.length - 4}
                </Badge>
              )}
            </div>

            {/* Add to cart button */}
            <Button onClick={handleAddToCart} disabled={product.stock === 0} className="w-full mt-3" size="sm">
              <ShoppingBag className="h-4 w-4 mr-2" />
              Add to Cart
            </Button>
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
