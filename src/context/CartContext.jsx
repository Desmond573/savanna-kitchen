import { createContext, useContext, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const CartContext = createContext(null)

/**
 * Shares the restaurant order (cart) between the navbar, the menu page
 * and the dish cards. The cart is persisted to localStorage.
 */
export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('savanna-kitchen-cart', [])

  const addToCart = (dish) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === dish.id)
      if (existing) {
        return prev.map((item) =>
          item.id === dish.id ? { ...item, qty: item.qty + 1 } : item,
        )
      }
      return [
        ...prev,
        {
          id: dish.id,
          name: dish.name,
          price: dish.price,
          emoji: dish.emoji,
          image: dish.image,
          qty: 1,
        },
      ]
    })
  }

  const changeQty = (id, delta) => {
    setItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    )
  }

  const removeFromCart = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const clearCart = () => setItems([])

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0)
  const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0)

  const value = useMemo(
    () => ({
      items,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
      totalCount,
      subtotal,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [items],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside a CartProvider')
  }
  return context
}
