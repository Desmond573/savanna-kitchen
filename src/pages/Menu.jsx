import { useMemo, useState } from 'react'
import DishCard from '../components/DishCard.jsx'
import { useCart } from '../context/CartContext.jsx'
import dishes, { categories, formatPrice } from '../data/dishes.js'
import useLocalStorage from '../hooks/useLocalStorage.js'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Menu() {
  usePageTitle('Menu')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [favorites, setFavorites] = useLocalStorage('savanna-kitchen-favorites', [])
  const [orderMessage, setOrderMessage] = useState('')
  const { items, changeQty, removeFromCart, clearCart, subtotal, totalCount } = useCart()

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id],
    )
  }

  const visibleDishes = useMemo(() => {
    const q = query.trim().toLowerCase()
    return dishes.filter((dish) => {
      const matchesCategory = category === 'All' || dish.category === category
      const matchesQuery =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q)
      const matchesFavorite = !favoritesOnly || favorites.includes(dish.id)
      return matchesCategory && matchesQuery && matchesFavorite
    })
  }, [query, category, favorites, favoritesOnly])

  const handleCheckout = () => {
    if (items.length === 0) return
    setOrderMessage(
      `Order placed! ${totalCount} item${totalCount === 1 ? '' : 's'} totalling ${formatPrice(
        subtotal,
      )}. This is a demo checkout - no payment was taken.`,
    )
    clearCart()
  }

  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">Eat well</p>
          <h1>Our menu</h1>
          <p>
            Twelve house favourites, cooked to order. Filter by category, search for a dish, or
            heart the ones you love.
          </p>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <div className="menu-toolbar">
            <div className="search-box">
              <span className="search-icon" aria-hidden="true">
                🔍
              </span>
              <label className="visually-hidden" htmlFor="dish-search">
                Search dishes
              </label>
              <input
                id="dish-search"
                type="search"
                placeholder="Search dishes…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>

            <div className="chip-row" role="group" aria-label="Filter by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`chip${category === cat ? ' active' : ''}`}
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`chip chip-fav${favoritesOnly ? ' active' : ''}`}
              aria-pressed={favoritesOnly}
              onClick={() => setFavoritesOnly((prev) => !prev)}
            >
              ♥ Favourites{favorites.length > 0 ? ` (${favorites.length})` : ''}
            </button>
          </div>

          <div className="menu-layout">
            <div>
              <p className="results-count" role="status">
                {visibleDishes.length} dish{visibleDishes.length === 1 ? '' : 'es'} found
              </p>

              {visibleDishes.length > 0 ? (
                <div className="dish-grid">
                  {visibleDishes.map((dish) => (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      favorite={favorites.includes(dish.id)}
                      onToggleFavorite={toggleFavorite}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p className="empty-emoji" aria-hidden="true">
                    🍽️
                  </p>
                  <h3>No dishes match your search</h3>
                  <p>Try a different keyword or clear the filters.</p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setQuery('')
                      setCategory('All')
                      setFavoritesOnly(false)
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>

            <aside className="cart-panel" aria-label="Your order">
              <div className="cart-head">
                <h2>Your order</h2>
                <span className="cart-badge" aria-label={`${totalCount} items in order`}>
                  {totalCount}
                </span>
              </div>

              {items.length === 0 ? (
                <p className="cart-empty">Your order is empty. Add a dish to get started.</p>
              ) : (
                <>
                  <ul className="cart-list">
                    {items.map((item) => (
                      <li className="cart-item" key={item.id}>
                        {item.image ? (
                          <img className="cart-thumb" src={item.image} alt="" />
                        ) : (
                          <span className="cart-item-emoji" aria-hidden="true">
                            {item.emoji}
                          </span>
                        )}
                        <div className="cart-item-info">
                          <strong>{item.name}</strong>
                          <span>{formatPrice(item.price)} each</span>
                        </div>
                        <div className="qty-controls">
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => changeQty(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                          >
                            −
                          </button>
                          <span aria-live="polite">{item.qty}</span>
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => changeQty(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          className="remove-btn"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name} from order`}
                        >
                          ✕
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="cart-total">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>

                  <button type="button" className="btn btn-primary btn-block" onClick={handleCheckout}>
                    Checkout (demo)
                  </button>
                  <button type="button" className="btn-clear" onClick={clearCart}>
                    Clear order
                  </button>
                </>
              )}

              {orderMessage && (
                <p className="order-message" role="status">
                  {orderMessage}
                  <button
                    type="button"
                    className="order-dismiss"
                    onClick={() => setOrderMessage('')}
                    aria-label="Dismiss message"
                  >
                    ✕
                  </button>
                </p>
              )}
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
