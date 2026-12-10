import React, { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Heart,
  LogOut,
  Mail,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Brand } from './Login.jsx';
import { categories, categoryPhotos } from '../seed.js';

const money = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n || 0);

export default function ConsumerDashboard({
  products,
  orders,
  cart,
  favorites,
  setFavorites,
  addToCart,
  setModal,
  setDrawer,
  pathname,
  go,
  signOut,
  notify,
}) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All items');
  const [sortBy, setSortBy] = useState('featured');
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [newsletter, setNewsletter] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const visibleProducts = useMemo(() => {
    let list = products.filter(
      (p) =>
        p.public &&
        (filter === 'All items' || p.category === filter) &&
        (!onlyFavs || favorites.includes(p.id)) &&
        (p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()))
    );
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'in-stock') list = [...list].sort((a, b) => b.stock - a.stock);
    return list;
  }, [products, filter, onlyFavs, favorites, query, sortBy]);

  const totalSpent = orders.reduce((acc, o) => acc + (o.total || 0), 0);
  const spendingData = useMemo(() => {
    if (!orders.length) {
      return [
        { name: 'Coffee', spent: 36 },
        { name: 'Kitchen', spent: 68 },
        { name: 'Home', spent: 52 },
        { name: 'Bath', spent: 28 },
      ];
    }
    const map = {};
    orders.forEach((o) =>
      o.items.forEach((it) => {
        const key = it.category.split(' ')[0];
        map[key] = (map[key] || 0) + it.price * it.qty;
      })
    );
    return Object.entries(map).map(([name, spent]) => ({ name, spent }));
  }, [orders]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletter.includes('@')) return;
    setSubscribed(true);
    setNewsletter('');
    notify('Subscribed to Maple & Moss journal');
  };

  return (
    <div className="consumer">
      <header className="consumer-head">
        <Brand onClick={() => go('/catalog', 'Catalog')} />
        <nav>
          <button
            type="button"
            className={pathname !== '/orders' ? 'nav-active' : ''}
            onClick={() => go('/catalog', 'Catalog')}
          >
            Shop
          </button>
          <button
            type="button"
            className={pathname === '/orders' ? 'nav-active' : ''}
            onClick={() => go('/orders', 'Orders')}
          >
            My orders {orders.length > 0 && <span className="pill-count">{orders.length}</span>}
          </button>
          <button type="button" className="bag-button" onClick={() => setModal('cart')}>
            <ShoppingBag size={17} /> Bag <b>{cart.reduce((a, x) => a + x.qty, 0)}</b>
          </button>
          <button type="button" className="icon-btn" onClick={signOut} title="Sign out" aria-label="Sign out">
            <LogOut size={16} />
          </button>
        </nav>
      </header>

      {pathname === '/orders' ? (
        <section className="orders-page">
          <div className="orders-header">
            <div>
              <span className="warm-eyebrow">YOUR MAPLE & MOSS ACCOUNT</span>
              <h1>Orders, on their way.</h1>
              <p>Follow your recent purchases from our workshop to your door.</p>
            </div>
            <button type="button" className="button warm" onClick={() => go('/catalog', 'Catalog')}>
              Continue shopping <ArrowUpRight size={15} />
            </button>
          </div>

          <div className="consumer-kpis">
            <div className="c-kpi">
              <span>TOTAL ORDERS</span>
              <strong>{orders.length}</strong>
              <small><Package size={14} /> Tracked deliveries</small>
            </div>
            <div className="c-kpi">
              <span>TOTAL SPENT</span>
              <strong>{money(totalSpent)}</strong>
              <small><Sparkles size={14} /> Across {orders.reduce((a, o) => a + o.items.length, 0)} items</small>
            </div>
            <div className="c-kpi">
              <span>SAVED FAVOURITES</span>
              <strong>{favorites.length}</strong>
              <small><Heart size={14} /> In your wishlist</small>
            </div>
          </div>

          <div className="orders-grid">
            <div className="orders-list-col">
              {orders.length ? (
                orders.map((o) => (
                  <article className="order-card" key={o.id}>
                    <div className="order-top">
                      <div>
                        <b>Order {o.id}</b>
                        <small>Placed {o.date} · {money(o.total)}</small>
                      </div>
                      <strong>{o.status}</strong>
                    </div>
                    <div className="order-timeline">
                      {['Placed', 'Packed', 'Shipped', 'Delivered'].map((x, i) => {
                        const idx = ['Placed', 'Packed', 'Shipped', 'Delivered'].indexOf(o.status || 'Placed');
                        return (
                          <span key={x} className={i <= idx ? 'complete' : ''}>
                            <i />
                            {x}
                          </span>
                        );
                      })}
                    </div>
                    <div className="order-items-list">
                      {o.items.map((p) => (
                        <div key={p.id} className="order-item-row">
                          <span>{p.name} × {p.qty}</span>
                          <button type="button" onClick={() => addToCart(p)}>Reorder</button>
                        </div>
                      ))}
                    </div>
                  </article>
                ))
              ) : (
                <div className="empty-shop">
                  <ShoppingBag size={28} />
                  <b>No orders yet</b>
                  <span>Your orders will appear here when you find a favourite.</span>
                </div>
              )}
            </div>

            <aside className="consumer-chart-card">
              <span className="warm-eyebrow">SPENDING BY DEPARTMENT</span>
              <h3>Your collection mix</h3>
              <div className="consumer-chart-box">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={spendingData}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#5d6b58', fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#5d6b58', fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{ background: '#fbf8f2', border: '1px solid #d9d3c7', borderRadius: 10, color: '#273124' }}
                    />
                    <Bar dataKey="spent" fill="#647d56" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="shipping-note">
                <Truck size={16} />
                <span>Complimentary carbon-neutral shipping on orders over $75.</span>
              </div>
            </aside>
          </div>
        </section>
      ) : (
        <>
          <section className="shop-hero">
            <div>
              <span className="warm-eyebrow">MADE FOR SLOWER MORNINGS</span>
              <h1>Good things,<br />well chosen.</h1>
              <p>Thoughtful everyday objects from independent makers, crafted to last.</p>
              <div className="hero-cta-row">
                <button
                  type="button"
                  className="button warm"
                  onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Explore the collection <ArrowDownRight size={16} />
                </button>
                <button type="button" className="button warm-outline" onClick={() => go('/orders', 'Orders')}>
                  Track my orders
                </button>
              </div>
            </div>
            <div className="shop-hero-art">
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80"
                alt="Curated morning essentials"
              />
              <span>CURATED FOR EVERYDAY</span>
            </div>
          </section>

          <section className="shop-section" id="catalog">
            <div className="shop-title">
              <div>
                <span className="warm-eyebrow">THE MAPLE & MOSS EDIT</span>
                <h2>Find your everyday favourite</h2>
              </div>
              <div className="shop-controls">
                <div className="shop-search">
                  <Search size={15} />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search the collection"
                  />
                </div>
                <select className="shop-sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="in-stock">Availability</option>
                </select>
                <button
                  type="button"
                  className={`fav-filter ${onlyFavs ? 'active' : ''}`}
                  onClick={() => setOnlyFavs(!onlyFavs)}
                >
                  <Heart size={14} /> Saved ({favorites.length})
                </button>
              </div>
            </div>

            <div className="shop-filters">
              {['All', ...categories].map((c) => (
                <button
                  type="button"
                  className={filter === c || (c === 'All' && filter === 'All items') ? 'active' : ''}
                  onClick={() => setFilter(c === 'All' ? 'All items' : c)}
                  key={c}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="catalog-grid">
              {visibleProducts.map((p, i) => (
                <article className="shop-card" key={p.id}>
                  <button type="button" className={`catalog-art art${i % 6}`} onClick={() => setDrawer(p)}>
                    <img
                      src={p.image || categoryPhotos[Math.max(0, categories.indexOf(p.category)) % categoryPhotos.length]}
                      alt={p.name}
                      loading="lazy"
                    />
                    <span>{p.category}</span>
                  </button>
                  <button
                    type="button"
                    className={`favorite ${favorites.includes(p.id) ? 'on' : ''}`}
                    aria-label="Save favorite"
                    onClick={() =>
                      setFavorites(
                        favorites.includes(p.id) ? favorites.filter((x) => x !== p.id) : [...favorites, p.id]
                      )
                    }
                  >
                    <Heart size={17} />
                  </button>
                  <div className="shop-info">
                    <div>
                      <b>{p.name}</b>
                      <small>
                        {p.stock === 0 ? 'Currently unavailable' : p.stock <= 3 ? `Only ${p.stock} left` : 'In stock'}
                      </small>
                    </div>
                    <strong>{money(p.price)}</strong>
                  </div>
                  <button type="button" className="add-bag" disabled={!p.stock} onClick={() => addToCart(p)}>
                    {p.stock ? 'Add to bag' : 'Sold out'} <Plus size={14} />
                  </button>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      <footer className="consumer-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
            <p>
              Small-batch homeware, pantry staples, and thoughtful everyday objects curated for slower mornings.
            </p>
          </div>
          <div>
            <h4>DEPARTMENTS</h4>
            {categories.slice(0, 4).map((c) => (
              <button
                type="button"
                key={c}
                onClick={() => {
                  go('/catalog', 'Catalog');
                  setFilter(c);
                  setTimeout(() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' }), 60);
                }}
              >
                {c}
              </button>
            ))}
          </div>
          <div>
            <h4>CUSTOMER CARE</h4>
            <button type="button" onClick={() => go('/orders', 'Orders')}>Track my order</button>
            <button type="button" onClick={() => setModal('cart')}>View shopping bag</button>
            <button type="button" onClick={() => notify('Free returns within 30 days on all orders')}>Shipping & Returns</button>
          </div>
          <div className="footer-news">
            <h4>THE SUNDAY LETTER</h4>
            <p>New maker releases and quiet seasonal edits.</p>
            {subscribed ? (
              <div className="subscribed-pill"><Check size={14} /> You’re on the list</div>
            ) : (
              <form onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={newsletter}
                  onChange={(e) => setNewsletter(e.target.value)}
                />
                <button type="submit" aria-label="Subscribe"><Mail size={15} /></button>
              </form>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Maple & Moss · Powered by StockFlow</span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to top <ArrowUp size={13} />
          </button>
        </div>
      </footer>
    </div>
  );
}
