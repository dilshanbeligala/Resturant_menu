import { useState, useEffect } from 'react'
import './App.css'
import foodBanner from './assets/images/food_banner.png'

interface MenuItem {
  id: number
  name: string
  description: string
  price: number
  image: string
  category: string
  rating?: number
  prepTime?: string
  isVegetarian?: boolean
  isSpicy?: boolean
}

interface CartItem extends MenuItem {
  quantity: number
}

interface Notification {
  id: number
  message: string
  type: 'success' | 'info' | 'warning'
}

function App() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [isDarkTheme, setIsDarkTheme] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'rating'>('name')
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [isCartExpanded, setIsCartExpanded] = useState(true)

  const categories = ['All', 'Soup', 'Buns', 'Salads', 'Rice', 'Kottu', 'Devilled', 'Noodles']

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Vegetable Fried Rice',
      description: 'Carrots, beans, cabbage, bell peppers, green peas, corn, broccoli, and mushrooms.',
      price: 1100,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop',
      category: 'Rice',
      rating: 4.5,
      prepTime: '15 min',
      isVegetarian: true,
      isSpicy: false
    },
    {
      id: 2,
      name: 'Chicken Fried Rice',
      description: 'Tender chicken with carrots, beans, cabbage, bell peppers, and aromatic spices.',
      price: 1400,
      image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400&h=300&fit=crop',
      category: 'Rice',
      rating: 4.8,
      prepTime: '20 min',
      isVegetarian: false,
      isSpicy: true
    },
    {
      id: 3,
      name: 'Sea Food Fried Rice',
      description: 'Fresh seafood mix with vegetables and special seasoning.',
      price: 1600,
      image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop',
      category: 'Rice',
      rating: 4.7,
      prepTime: '25 min',
      isVegetarian: false,
      isSpicy: false
    },
    {
      id: 4,
      name: 'Mix Fried Rice',
      description: 'Combination of chicken, seafood, and vegetables in perfect harmony.',
      price: 1500,
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop',
      category: 'Rice',
      rating: 4.6,
      prepTime: '22 min',
      isVegetarian: false,
      isSpicy: true
    }
  ]

  const totalItems = menuItems.length
  const totalCategories = categories.length - 1

  const filteredItems = menuItems
    .filter(item => 
      (selectedCategory === 'All' || item.category === selectedCategory) &&
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'price') return a.price - b.price
      if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0)
      return 0
    })

  const addToCart = (item: MenuItem) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id)
      if (existingItem) {
        showNotification(`${item.name} quantity increased`, 'success')
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      }
      showNotification(`${item.name} added to cart`, 'success')
      return [...prevCart, { ...item, quantity: 1 }]
    })
  }

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity === 0) {
      setCart(prevCart => prevCart.filter(item => item.id !== id))
      showNotification('Item removed from cart', 'info')
    } else {
      setCart(prevCart =>
        prevCart.map(item =>
          item.id === id ? { ...item, quantity: newQuantity } : item
        )
      )
    }
  }

  const clearCart = () => {
    setCart([])
    showNotification('Cart cleared', 'info')
  }

  const showNotification = (message: string, type: Notification['type']) => {
    const id = Date.now()
    setNotifications(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 3000)
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.05
  const total = subtotal + tax
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    localStorage.setItem('theme', isDarkTheme ? 'dark' : 'light')
  }, [isDarkTheme])

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      setIsDarkTheme(savedTheme === 'dark')
    }
  }, [])

  return (
    <div className={`app ${isDarkTheme ? 'dark-theme' : 'light-theme'}`}>
      {/* Notifications */}
      <div className="notifications-container">
        {notifications.map(notif => (
          <div key={notif.id} className={`notification notification-${notif.type}`}>
            <span>{notif.message}</span>
          </div>
        ))}
      </div>

      {/* Cart Sidebar */}
      <aside className={`cart-sidebar ${isCartExpanded ? 'expanded' : 'collapsed'}`}>
        <button 
          className="cart-toggle-btn"
          onClick={() => setIsCartExpanded(!isCartExpanded)}
          title={isCartExpanded ? 'Collapse Cart' : 'Expand Cart'}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d={isCartExpanded ? "M15 12l-5-5-5 5" : "M5 8l5 5 5-5"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {isCartExpanded && (
          <>
            <div className="cart-header">
              <div className="cart-header-top">
                <h2>Your Cart</h2>
                {cart.length > 0 && (
                  <button className="clear-cart-btn" onClick={clearCart} title="Clear Cart">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                      <path d="M2 4h14M6 4V3a1 1 0 011-1h4a1 1 0 011 1v1m2 0v11a2 2 0 01-2 2H6a2 2 0 01-2-2V4h10z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                )}
              </div>
              <p>View all the food and drinks you have added to your cart.</p>
              {cart.length > 0 && (
                <div className="cart-stats">
                  <span className="cart-stat-badge">{cartItemCount} items</span>
                  <span className="cart-stat-badge">Rs.{total.toFixed(2)}</span>
                </div>
              )}
            </div>

            <div className="cart-content">
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <div className="empty-cart-icon">🍽️</div>
                  <p className="empty-cart-text">Your cart is empty</p>
                  <p className="empty-cart-subtext">Start adding delicious items 🍔</p>
                </div>
              ) : (
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item-card">
                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <p className="cart-item-price">Rs.{item.price.toFixed(2)}</p>
                      </div>
                      <div className="cart-item-controls">
                        <button 
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                        <span className="qty-display">{item.quantity}</span>
                        <button 
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          −
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="cart-footer">
              <div className="cart-summary">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Tax (5%)</span>
                  <span>Rs. {tax.toFixed(2)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total</span>
                  <span>Rs. {total.toFixed(2)}</span>
                </div>
              </div>
              <button className="complete-order-btn" disabled={cart.length === 0}>
                COMPLETE ORDER ({cartItemCount} items)
              </button>
            </div>
          </>
        )}

        {!isCartExpanded && (
          <div className="cart-collapsed-view">
            <div className="cart-icon-large">
              🛒
              {cartItemCount > 0 && <span className="cart-badge-large">{cartItemCount}</span>}
            </div>
            <p className="cart-total-collapsed">Rs.{total.toFixed(2)}</p>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="app-header">
          <div className="top-bar">
            <div className="brand-section">
              <h1>Hungry?</h1>
              <p>Let's Eat Something Delicious 😊</p>
            </div>
            
            <div className="search-container">
              <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM19 19l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <input
                type="text"
                placeholder="Search dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              {searchQuery && (
                <button className="clear-search-btn" onClick={() => setSearchQuery('')}>
                  ×
                </button>
              )}
            </div>

            <div className="header-actions">
              <button 
                className="icon-btn" 
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                title={viewMode === 'grid' ? 'List View' : 'Grid View'}
              >
                {viewMode === 'grid' ? '☰' : '⊞'}
              </button>

              <button 
                className="icon-btn theme-toggle-btn" 
                onClick={() => setIsDarkTheme(!isDarkTheme)}
                title={isDarkTheme ? 'Light Mode' : 'Dark Mode'}
              >
                {isDarkTheme ? '☀️' : '🌙'}
              </button>
            </div>
          </div>

          <div className="header-content">
            <div className="header-banner">
              <img 
                src={foodBanner} 
                alt="Food Banner" 
                className="banner-full-image"
              />
              <div className="banner-overlay">
                <div className="banner-left">
                  <h2>FanBudget <span>Restaurant App</span></h2>
                </div>
                <div className="banner-right">
                  <div className="banner-stat-card">
                    <div className="banner-stat-number">{totalItems}</div>
                    <div className="banner-stat-label">Total Items</div>
                  </div>
                  <div className="banner-stat-card">
                    <div className="banner-stat-number">{totalCategories}</div>
                    <div className="banner-stat-label">Categories</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="menu-section">
          <div className="menu-header">
            <h3>Menu Categories</h3>
            <div className="sort-controls">
              <label>Sort:</label>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="sort-select">
                <option value="name">Name</option>
                <option value="price">Price</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>

          <div className="categories">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="menu-items">
            <div className="menu-items-header">
              <h3>{selectedCategory === 'All' ? 'All Items' : selectedCategory}</h3>
              <span className="items-count">{filteredItems.length} items</span>
            </div>
            <div className={`items-${viewMode}`}>
              {filteredItems.map(item => (
                <div key={item.id} className={`menu-item-card ${viewMode}-view`}>
                  <div className="item-image-container">
                    <img src={item.image} alt={item.name} />
                    <div className="item-badges">
                      {item.isVegetarian && <span className="badge badge-veg">🌱</span>}
                      {item.isSpicy && <span className="badge badge-spicy">🌶️</span>}
                    </div>
                    {item.rating && (
                      <div className="item-rating">
                        ⭐ <span>{item.rating}</span>
                      </div>
                    )}
                  </div>
                  <div className="item-details">
                    <div className="item-header">
                      <h4>{item.name}</h4>
                      {item.prepTime && <span className="prep-time">⏱️ {item.prepTime}</span>}
                    </div>
                    <p>{item.description}</p>
                    <div className="item-footer">
                      <span className="price">Rs.{item.price.toFixed(2)}</span>
                      <button className="add-btn" onClick={() => addToCart(item)}>
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
