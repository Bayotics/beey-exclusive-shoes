"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { ProductGallery } from "@/components/product-details/product-gallery"
import { ProductInfo } from "@/components/product-details/product-info"
import { ReviewForm } from "@/components/product-details/review-form"
import { ReviewsList } from "@/components/product-details/reviews-list"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { api, type Product, type Review } from "@/lib/api"

export default function ProductDetailPage() {
  const params = useParams()
  const productId = params.id as string

  const [product, setProduct] = useState<Product | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    if (productId) {
      fetchProduct()
    }
  }, [productId])

  const fetchProduct = async () => {
    try {
      setIsLoading(true)
      const response = await api.getProduct(productId)
      setProduct(response.product)
      setReviews(response.reviews)
    } catch (error: any) {
      setError(error.message || "Failed to load product")
    } finally {
      setIsLoading(false)
    }
  }

  const handleReviewSubmitted = () => {
    fetchProduct() // Refresh product and reviews
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="animate-pulse">
            <div className="aspect-square bg-muted rounded-lg mb-4"></div>
            <div className="flex space-x-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-20 h-20 bg-muted rounded-md"></div>
              ))}
            </div>
          </div>
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
            <div className="h-6 bg-muted rounded w-1/4"></div>
            <div className="h-32 bg-muted rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
        <p className="text-muted-foreground">{error || "The product you're looking for doesn't exist."}</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Product Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <ProductGallery images={product.images} productName={product.name} />
        <ProductInfo product={product} />
      </div>

      {/* Reviews Section */}
      <Tabs defaultValue="reviews" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="reviews" className="flex items-center space-x-2">
            <span>Reviews</span>
            <Badge variant="secondary">{reviews.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="write-review">Write Review</TabsTrigger>
        </TabsList>

        <TabsContent value="reviews" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Customer Reviews</span>
                {product.ratings.count > 0 && (
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold">{product.ratings.average.toFixed(1)}</span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-lg ${
                            i < Math.floor(product.ratings.average) ? "text-yellow-400" : "text-muted-foreground"
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">({product.ratings.count} reviews)</span>
                  </div>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ReviewsList reviews={reviews} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="write-review" className="mt-6">
          <ReviewForm productId={productId} onReviewSubmitted={handleReviewSubmitted} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
