import { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/dishes'

/**
 * Reusable card used for every dish on the Home and Menu pages.
 * It receives its content through props and reads the cart from context.
 */
export default function DishCard({ dish, favorite = false, onToggleFavorite }) {
  const { addToCart } = useCart()
  const [justAdded, setJustAdded] = useState(false)

  useEffect(() => {
    if (!justAdded) return undefined
    const timer = setTimeout(() => setJustAdded(false), 1400)
    return () => clearTimeout(timer)
  }, [justAdded])

  const handleAdd = () => {
    addToCart(dish)
    setJustAdded(true)
  }

  return (
    <article className="dish-card">
      <div className="dish-art" data-category={dish.category}>
        {dish.image ? (
          <img className="dish-photo" src={dish.image} alt={dish.name} loading="lazy" />
        ) : (
          <span className="dish-emoji" aria-hidden="true">
            {dish.emoji}
          </span>
        )}
        {dish.popular && <span className="dish-badge">Popular</span>}
        {onToggleFavorite && (
          <button
            type="button"
            className={`fav-btn${favorite ? ' is-fav' : ''}`}
            onClick={() => onToggleFavorite(dish.id)}
            aria-pressed={favorite}
            aria-label={`${favorite ? 'Remove' : 'Add'} ${dish.name} ${favorite ? 'from' : 'to'} favourites`}
          >
            {favorite ? '♥' : '♡'}
          </button>
        )}
      </div>

      <div className="dish-body">
        <div className="dish-title-row">
          <h3>{dish.name}</h3>
          <span className="dish-price">{formatPrice(dish.price)}</span>
        </div>
        <p className="dish-desc">{dish.description}</p>
        <div className="dish-meta">
          <span className="dish-category">{dish.category}</span>
          <span className="spice" aria-label={`Spice level ${dish.spice} out of 3`}>
            {dish.spice > 0 ? '🌶'.repeat(dish.spice) : 'Mild'}
          </span>
        </div>
        <button type="button" className={`btn-add${justAdded ? ' added' : ''}`} onClick={handleAdd}>
          {justAdded ? 'Added to order ✓' : 'Add to order'}
        </button>
      </div>
    </article>
  )
}
