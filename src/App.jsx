import { useMemo, useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'Velvet Rose', price: 24, tag: 'Bestseller', color: '#b95f78', shape: 'almond', art: 'rose' },
  { id: 2, name: 'Milk & Chrome', price: 28, tag: 'New', color: '#ece7dd', shape: 'coffin', art: 'chrome' },
  { id: 3, name: 'Midnight Bloom', price: 26, tag: 'Limited', color: '#30263f', shape: 'oval', art: 'bloom' },
  { id: 4, name: 'Butterfly Kiss', price: 22, tag: 'New', color: '#e6b9c8', shape: 'almond', art: 'butterfly' },
  { id: 5, name: 'Soft Focus', price: 24, tag: 'Bestseller', color: '#cda895', shape: 'square', art: 'swirl' },
  { id: 6, name: 'Golden Hour', price: 30, tag: 'Limited', color: '#b88a55', shape: 'coffin', art: 'gold' },
]

function Icon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></>,
    bag: <><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    minus: <path d="M5 12h14"/>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function NailArt({ product, large = false }) {
  return (
    <div className={`nail-art ${large ? 'large' : ''} art-${product.art}`}>
      {[0, 1, 2, 3, 4].map((n) => (
        <span className={`nail nail-${n}`} key={n} style={{ '--nail': product.color }}>
          {product.art === 'chrome' && <i />}
          {product.art === 'rose' && <b>✿</b>}
          {product.art === 'bloom' && <b>✦</b>}
          {product.art === 'butterfly' && <b>◈</b>}
          {product.art === 'swirl' && <em />}
          {product.art === 'gold' && <i />}
        </span>
      ))}
    </div>
  )
}

function App() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [favorites, setFavorites] = useState([])
  const [toast, setToast] = useState('')

  const filtered = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'All' || product.shape === category.toLowerCase() || product.tag === category
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  }), [category, search])

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  function addToCart(product) {
    setCart((items) => {
      const found = items.find((item) => item.id === product.id)
      return found
        ? items.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { ...product, quantity: 1 }]
    })
    setToast(`${product.name} added to bag`)
    window.setTimeout(() => setToast(''), 2200)
  }

  function changeQuantity(id, delta) {
    setCart((items) => items
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + delta } : item)
      .filter((item) => item.quantity > 0))
  }

  function toggleFavorite(id) {
    setFavorites((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id])
  }

  return (
    <div className="app">
      <header>
        <button className="brand" onClick={() => { setCategory('All'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>mivoe</button>
        <nav aria-label="Main navigation">
          <button className={category === 'All' ? 'active' : ''} onClick={() => setCategory('All')}>Shop</button>
          <button onClick={() => { setCategory('New'); document.querySelector('.collection')?.scrollIntoView({ behavior: 'smooth' }) }}>New drops</button>
          <button onClick={() => setCategory('Bestseller')}>Bestsellers</button>
          <button onClick={() => setCategory('Limited')}>Limited</button>
        </nav>
        <div className="header-actions">
          <label className="search">
            <Icon name="search" size={18} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search" aria-label="Search products" />
          </label>
          <button className="icon-button account" aria-label="Account"><Icon name="user" /></button>
          <button className="icon-button bag-button" aria-label={`Shopping bag with ${cartCount} items`} onClick={() => setCartOpen(true)}>
            <Icon name="bag" />
            {cartCount > 0 && <span>{cartCount}</span>}
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">THE NEW EDIT · 2026</p>
            <h1>Make every<br/>hand a moment.</h1>
            <p className="hero-text">Salon-worthy press-on nails,<br/>made for wherever you’re going.</p>
            <button className="primary" onClick={() => document.querySelector('.collection')?.scrollIntoView({ behavior: 'smooth' })}>
              Shop the collection <Icon name="arrow" />
            </button>
          </div>
          <div className="hero-art">
            <NailArt product={products[0]} large />
            <span className="hero-note">wear the<br/>unexpected</span>
          </div>
        </section>

        <section className="collection">
          <div className="collection-heading">
            <div>
              <p className="eyebrow">FIND YOUR LOOK</p>
              <h2>The collection</h2>
            </div>
            <div className="filters" aria-label="Product filters">
              {['All', 'Almond', 'Coffin', 'Oval', 'Square'].map((item) => (
                <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>
              ))}
            </div>
          </div>

          <div className="product-grid">
            {filtered.map((product) => (
              <article className="product" key={product.id}>
                <div className="product-image">
                  <span className="tag">{product.tag}</span>
                  <button className={`favorite ${favorites.includes(product.id) ? 'selected' : ''}`} onClick={() => toggleFavorite(product.id)} aria-label={`Favorite ${product.name}`}>
                    <Icon name="heart" size={19} />
                  </button>
                  <NailArt product={product} />
                  <button className="quick-add" onClick={() => addToCart(product)}>
                    <Icon name="plus" size={18} /> Quick add
                  </button>
                </div>
                <div className="product-info">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.shape} · 24 nails</p>
                  </div>
                  <strong>${product.price}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {cartOpen && (
        <>
          <button className="backdrop" aria-label="Close shopping bag" onClick={() => setCartOpen(false)} />
          <aside className="cart" aria-label="Shopping bag">
            <div className="cart-heading">
              <h2>Your bag <span>{cartCount}</span></h2>
              <button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close"><Icon name="close" /></button>
            </div>
            {cart.length === 0 ? (
              <div className="empty-cart">
                <Icon name="bag" size={34} />
                <h3>Your bag is empty</h3>
                <p>Find a set that feels like you.</p>
                <button className="primary" onClick={() => setCartOpen(false)}>Start shopping</button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className="cart-thumb"><NailArt product={item} /></div>
                      <div className="cart-details">
                        <h3>{item.name}</h3>
                        <p>{item.shape} · 24 nails</p>
                        <div className="quantity">
                          <button onClick={() => changeQuantity(item.id, -1)} aria-label={`Remove one ${item.name}`}><Icon name="minus" size={14}/></button>
                          <span>{item.quantity}</span>
                          <button onClick={() => changeQuantity(item.id, 1)} aria-label={`Add one ${item.name}`}><Icon name="plus" size={14}/></button>
                        </div>
                      </div>
                      <strong>${item.price * item.quantity}</strong>
                    </div>
                  ))}
                </div>
                <div className="cart-footer">
                  <div><span>Subtotal</span><strong>${subtotal}</strong></div>
                  <p>Shipping and taxes calculated at checkout</p>
                  <button className="primary" onClick={() => setToast('Checkout is ready to connect')}>Checkout <Icon name="arrow"/></button>
                </div>
              </>
            )}
          </aside>
        </>
      )}

      {toast && <div className="toast">{toast}</div>}

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Icon name="bag" size={18}/><span>Shop</span></button>
        <button onClick={() => setCategory('All')}><Icon name="search" size={18}/><span>Browse</span></button>
        <button><Icon name="user" size={18}/><span>Account</span></button>
        <button onClick={() => setCartOpen(true)}><Icon name="bag" size={18}/><span>Bag{cartCount ? ` (${cartCount})` : ''}</span></button>
      </nav>
    </div>
  )
}

export default App
