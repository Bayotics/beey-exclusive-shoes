export interface CartItem {
  productId: string
  name: string
  price: number
  image: string
  size: string
  color: string
  quantity: number
}

export class CartManager {
  private static STORAGE_KEY = "beey-cart"

  static getCart(): CartItem[] {
    if (typeof window === "undefined") return []
    const cart = localStorage.getItem(this.STORAGE_KEY)
    return cart ? JSON.parse(cart) : []
  }

  static addToCart(item: Omit<CartItem, "quantity"> & { quantity?: number }): void {
    const cart = this.getCart()
    const existingItemIndex = cart.findIndex(
      (cartItem) =>
        cartItem.productId === item.productId && cartItem.size === item.size && cartItem.color === item.color,
    )

    if (existingItemIndex > -1) {
      cart[existingItemIndex].quantity += item.quantity || 1
    } else {
      cart.push({ ...item, quantity: item.quantity || 1 })
    }

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cart))
    window.dispatchEvent(new CustomEvent("cartUpdated"))
  }

  static removeFromCart(productId: string, size: string, color: string): void {
    const cart = this.getCart()
    const updatedCart = cart.filter(
      (item) => !(item.productId === productId && item.size === size && item.color === color),
    )
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updatedCart))
    window.dispatchEvent(new CustomEvent("cartUpdated"))
  }

  static updateQuantity(productId: string, size: string, color: string, quantity: number): void {
    const cart = this.getCart()
    const itemIndex = cart.findIndex(
      (item) => item.productId === productId && item.size === size && item.color === color,
    )

    if (itemIndex > -1) {
      if (quantity <= 0) {
        cart.splice(itemIndex, 1)
      } else {
        cart[itemIndex].quantity = quantity
      }
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cart))
      window.dispatchEvent(new CustomEvent("cartUpdated"))
    }
  }

  static clearCart(): void {
    localStorage.removeItem(this.STORAGE_KEY)
    window.dispatchEvent(new CustomEvent("cartUpdated"))
  }

  static getCartTotal(): number {
    const cart = this.getCart()
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  static getCartItemCount(): number {
    const cart = this.getCart()
    return cart.reduce((count, item) => count + item.quantity, 0)
  }
}
