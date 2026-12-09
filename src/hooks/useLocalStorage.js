import { useEffect, useState } from 'react'

/**
 * Custom hook that keeps a piece of state in sync with localStorage.
 * Used for the shopping cart and the favourites list, so they survive a page refresh.
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage can be unavailable (private mode, quota) - the app still works in memory.
    }
  }, [key, value])

  return [value, setValue]
}
