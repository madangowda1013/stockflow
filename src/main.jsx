import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Check, Plus, ShoppingBag, X } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import './design-system.css';
import './style.css';
import { categories, ordersSeed, productsSeed } from './seed.js';
import Login from './components/Login.jsx';
import ConsumerDashboard from './components/ConsumerDashboard.jsx';
import OwnerDashboard from './components/OwnerDashboard.jsx';

const money = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n || 0);

const read = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};

function ProductDrawer({ p, close, owner, log, add }) {
  return (
    <>
      <div className="drawer-overlay" onClick={close} />
      <aside className="detail-drawer">
        <div className="drawer-head">
          <span>PRODUCT DETAIL</span>
          <button type="button" onClick={close} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="drawer-product-art">✳</div>
        <span className="kicker">{p.category.toUpperCase()}</span>
        <h2>{p.name}</h2>
        <p>
          {p.sku} · {p.supplier}
        </p>
        <div className="drawer-facts">
          <div>
            <small>ON HAND</small>
            <b>{owner ? p.stock : p.stock === 0 ? 'Unavailable' : p.stock <= 3 ? `Only ${p.stock} left` : 'In stock'}</b>
          </div>
          {owner &&
            [
              ['UNIT COST', money(p.cost)],
              ['STOCK VALUE', money(p.cost * p.stock)],
              ['REORDER AT', `${p.min} units`],
            ].map(([a, b]) => (
              <div key={a}>
                <small>{a}</small>
                <b>{b}</b>
              </div>
            ))}
        </div>
        <b className="trend-label">30-day stock trend</b>
        <div className="drawer-trend">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={p.trend.map((v, i) => ({ i, v }))}>
              <defs>
                <linearGradient id="drawerfill" x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="#35d8c1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#35d8c1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area dataKey="v" type="monotone" stroke="#35d8c1" fill="url(#drawerfill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        {owner ? (
          <button
            type="button"
            className="button primary drawer-action"
            onClick={() => log(p, { stock: p.stock + 5 }, 'Quick adjustment +5')}
          >
            Quick adjust +5 <Plus size={15} />
          </button>
        ) : (
          <button
            type="button"
            className="button warm drawer-action"
            disabled={!p.stock}
            onClick={() => add?.(p)}
          >
            Add to bag <ShoppingBag size={15} />
          </button>
        )}
      </aside>
    </>
  );
}

function Modal({ type, products, close, save, receive, cart, setCart, checkout, wallet, addMoney, lastOrder, go }) {
  const [form, setForm] = useState({
    name: '',
    sku: '',
    category: categories[0],
    price: '',
    cost: '',
    stock: '0',
    min: '10',
    supplier: 'Juniper & Co.',
  });

  const [addingMoney, setAddingMoney] = useState(false);

  if (type === 'thankyou' && lastOrder) {
    return (
      <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="thankyou-card anim-fade">
          <div className="ty-badge">
            <Check size={28} />
          </div>
          <span className="warm-eyebrow">ORDER CONFIRMED</span>
          <h2>Thank you for your order!</h2>
          <p>
            Your order <b>{lastOrder.id}</b> ({lastOrder.items.reduce((a, x) => a + x.qty, 0)} items ·{' '}
            <b>{money(lastOrder.total)}</b>) is being prepared with care.
          </p>
          <div className="ty-actions">
            <button
              type="button"
              className="button warm"
              onClick={() => {
                close();
                go('/orders', 'Orders');
              }}
            >
              Track my order <ArrowUpRight size={15} />
            </button>
            <button type="button" className="button warm-outline" onClick={close}>
              Continue shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'cart') {
    const subtotal = cart.reduce((a, x) => a + x.qty * x.price, 0);
    return (
      <>
        <div className="drawer-overlay" onClick={close} />
        <aside className="detail-drawer cart-drawer">
          <div className="drawer-head">
            <span>YOUR BAG · {cart.reduce((a, x) => a + x.qty, 0)} ITEMS</span>
            <button type="button" onClick={close} aria-label="Close">
              <X />
            </button>
          </div>
          <h2>A few lovely things.</h2>

          <div className={`wallet-card ${addingMoney ? 'shimmer' : ''}`}>
            <div className="wallet-top">
              <span>MAPLE &amp; MOSS WALLET</span>
              <b>{money(wallet)}</b>
            </div>
            <div className="wallet-actions">
              <button type="button" onClick={() => setAddingMoney(!addingMoney)}>
                {addingMoney ? 'Done' : '+ Add Money'}
              </button>
              {addingMoney && (
                <div className="wallet-pills">
                  {[25, 50, 100].map((amt) => (
                    <button type="button" key={amt} onClick={() => addMoney(amt)}>
                      +${amt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {cart.map((p) => (
            <div className="cart-line" key={p.id}>
              <i>✳</i>
              <span>
                <b>{p.name}</b>
                <small>{money(p.price)}</small>
                <span className="stepper">
                  <button
                    type="button"
                    onClick={() =>
                      setCart(cart.map((x) => (x.id === p.id ? { ...x, qty: Math.max(1, x.qty - 1) } : x)))
                    }
                  >
                    −
                  </button>
                  {p.qty}
                  <button
                    type="button"
                    onClick={() => setCart(cart.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x)))}
                  >
                    +
                  </button>
                </span>
              </span>
              <b>{money(p.price * p.qty)}</b>
            </div>
          ))}
          {!cart.length && <div className="empty-shop">Your bag is waiting for something lovely.</div>}
          <div className="cart-total">
            <span>Subtotal</span>
            <b>{money(subtotal)}</b>
          </div>
          <button
            type="button"
            disabled={!cart.length || wallet < subtotal}
            className="button warm drawer-action"
            onClick={checkout}
          >
            {wallet < subtotal ? `Add ${money(subtotal - wallet)} to checkout` : 'Place order'}{' '}
            <ArrowUpRight size={15} />
          </button>
        </aside>
      </>
    );
  }

  const submit = (e) => {
    e.preventDefault();
    if (type === 'purchase') {
      const fd = new FormData(e.currentTarget);
      const p = products.find((x) => x.id === +fd.get('product'));
      if (p) receive(p, +fd.get('qty'));
      return;
    }
    save({
      ...form,
      id: Date.now(),
      price: +form.price,
      cost: +form.cost,
      stock: +form.stock,
      min: +form.min,
      public: true,
      trend: Array(30).fill(+form.stock),
    });
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && close()}>
      <form className="modal-card" onSubmit={submit}>
        <div className="section-head">
          <div>
            <span className="kicker">{type === 'purchase' ? 'INBOUND STOCK' : 'NEW CATALOGUE ITEM'}</span>
            <h2>{type === 'purchase' ? 'Receive purchase order' : 'Add inventory item'}</h2>
          </div>
          <button type="button" className="icon" onClick={close} aria-label="Close">
            <X size={17} />
          </button>
        </div>
        {type === 'purchase' ? (
          <div className="purchase-fields">
            <label>
              Product
              <select name="product">
                {products
                  .filter((p) => p.stock <= p.min)
                  .map((p) => (
                    <option value={p.id} key={p.id}>
                      {p.name} · {p.supplier}
                    </option>
                  ))}
              </select>
            </label>
            <label>
              Quantity to receive
              <input name="qty" type="number" min="1" defaultValue="20" required />
            </label>
          </div>
        ) : (
          <div className="modal-fields">
            {[
              ['name', 'Product name', 'text'],
              ['sku', 'SKU', 'text'],
              ['category', 'Category', 'select'],
              ['price', 'Retail price ($)', 'number'],
              ['cost', 'Unit cost ($)', 'number'],
              ['stock', 'Opening stock', 'number'],
              ['min', 'Reorder point', 'number'],
              ['supplier', 'Supplier', 'text'],
            ].map(([key, label, inputType]) => (
              <label key={key} className={['name', 'supplier'].includes(key) ? 'wide' : ''}>
                {label}
                {inputType === 'select' ? (
                  <select value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })}>
                    {categories.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    required
                    type={inputType}
                    min={inputType === 'number' ? 0 : undefined}
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  />
                )}
              </label>
            ))}
            <label className="wide checkbox-line">
              <input type="checkbox" defaultChecked /> Visible in consumer catalogue
            </label>
          </div>
        )}
        <div className="modal-actions">
          <button type="button" className="button" onClick={close}>
            Cancel
          </button>
          <button className="button primary">{type === 'purchase' ? 'Receive stock' : 'Create item'}</button>
        </div>
      </form>
    </div>
  );
}

function App() {
  const [products, setProducts] = useState(() => read('sf-products', productsSeed));
  const [audit, setAudit] = useState(() => read('sf-audit', []));
  const [orders, setOrders] = useState(() => read('sf-orders', ordersSeed));
  const [role, setRole] = useState(() => read('sf-role', ''));
  const [page, setPage] = useState('Dashboard');
  const [drawer, setDrawer] = useState(null);
  const [modal, setModal] = useState('');
  const [toast, setToast] = useState('');
  const [dark, setDark] = useState(() => read('sf-dark', true));
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [wallet, setWallet] = useState(() => read('sf-wallet', 150));
  const [lastOrder, setLastOrder] = useState(null);
  const [pathname, setPathname] = useState(location.pathname);

  useEffect(() => {
    const fn = () => setPathname(location.pathname);
    addEventListener('popstate', fn);
    return () => removeEventListener('popstate', fn);
  }, []);

  useEffect(() => localStorage.setItem('sf-products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('sf-audit', JSON.stringify(audit)), [audit]);
  useEffect(() => localStorage.setItem('sf-orders', JSON.stringify(orders)), [orders]);
  useEffect(() => localStorage.setItem('sf-wallet', JSON.stringify(wallet)), [wallet]);
  useEffect(() => localStorage.setItem('sf-dark', JSON.stringify(dark)), [dark]);

  const go = (path, label) => {
    history.pushState({}, '', path);
    setPathname(path);
    if (label) setPage(label);
  };

  const notify = (m) => {
    setToast(m);
    setTimeout(() => setToast(''), 2500);
  };

  const changeRole = (r) => {
    setRole(r);
    localStorage.setItem('sf-role', JSON.stringify(r));
    go(r === 'owner' ? '/dashboard' : '/catalog', r === 'owner' ? 'Dashboard' : 'Catalog');
  };

  const signOut = () => {
    const prev = role;
    localStorage.removeItem('sf-role');
    setRole('');
    go(prev === 'consumer' ? '/login/consumer' : '/login/owner');
  };

  const log = (p, next, action = 'Adjusted stock') => {
    setProducts(products.map((x) => (x.id === p.id ? { ...x, ...next } : x)));
    setAudit([
      {
        id: Date.now(),
        product: p.name,
        sku: p.sku,
        user: 'Maya Shah',
        action,
        before: p.stock,
        after: next.stock ?? p.stock,
        time: new Date().toLocaleString(),
      },
      ...audit,
    ]);
    notify('Changes saved');
  };

  const addToCart = (p) => {
    setCart((c) => {
      const found = c.find((x) => x.id === p.id);
      return found ? c.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x)) : [...c, { ...p, qty: 1 }];
    });
    notify('Added to your bag');
  };

  const exportCsv = (ids) => {
    const list = ids ? products.filter((p) => ids.includes(p.id)) : products;
    const rows = [
      ['SKU', 'Product', 'Category', 'On hand', 'Reorder point', 'Unit cost', 'Status'],
      ...list.map((p) => [
        p.sku,
        p.name,
        p.category,
        p.stock,
        p.min,
        p.cost,
        p.stock === 0 ? 'Out of stock' : p.stock <= p.min ? 'Low stock' : 'Healthy',
      ]),
    ];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv' }));
    a.download = 'stockflow-inventory.csv';
    a.click();
    URL.revokeObjectURL(a.href);
    notify('CSV exported');
  };

  const consumerPath = pathname === '/catalog' || pathname === '/orders';
  if (!role && pathname !== '/login/consumer') return <Login kind="owner" go={go} login={changeRole} />;
  if (role === 'consumer' && pathname === '/login/owner') return <Login kind="consumer" go={go} login={changeRole} blocked />;
  if (role === 'owner' && pathname === '/login/consumer') return <Login kind="owner" go={go} login={changeRole} blocked />;
  if (pathname === '/login/consumer') return <Login kind="consumer" go={go} login={changeRole} />;
  if (pathname === '/login/owner') return <Login kind="owner" go={go} login={changeRole} />;
  if (role === 'consumer' && !consumerPath) return <Login kind="consumer" go={go} login={changeRole} blocked />;
  if (role === 'owner' && consumerPath) return <Login kind="owner" go={go} login={changeRole} blocked />;

  return (
    <>
      {role === 'consumer' ? (
        <ConsumerDashboard
          products={products}
          orders={orders}
          setOrders={setOrders}
          cart={cart}
          favorites={favorites}
          setFavorites={setFavorites}
          addToCart={addToCart}
          setModal={setModal}
          setDrawer={setDrawer}
          pathname={pathname}
          go={go}
          signOut={signOut}
          notify={notify}
        />
      ) : (
        <OwnerDashboard
          products={products}
          setProducts={setProducts}
          audit={audit}
          setAudit={setAudit}
          orders={orders}
          setOrders={setOrders}
          page={page}
          setPage={setPage}
          go={go}
          dark={dark}
          setDark={setDark}
          setDrawer={setDrawer}
          setModal={setModal}
          exportCsv={exportCsv}
          log={log}
          notify={notify}
          signOut={signOut}
        />
      )}

      {toast && (
        <div className="toast">
          <Check size={16} />
          {toast}
          <button type="button" onClick={() => setToast('')} aria-label="Dismiss">
            <X size={14} />
          </button>
        </div>
      )}

      {drawer && (
        <ProductDrawer
          p={drawer}
          close={() => setDrawer(null)}
          owner={role === 'owner'}
          log={log}
          add={addToCart}
        />
      )}

      {modal && (
        <Modal
          type={modal}
          products={products}
          close={() => setModal('')}
          save={(p) => {
            setProducts([{ ...p, id: Date.now(), trend: Array(30).fill(p.stock) }, ...products]);
            setModal('');
            notify('Product created');
          }}
          receive={(p, qty) => {
            log(p, { stock: p.stock + qty }, 'Purchase order received');
            setModal('');
          }}
          cart={cart}
          setCart={setCart}
          wallet={wallet}
          addMoney={(amt) => {
            setWallet((w) => w + amt);
            notify(`Added ${money(amt)} to wallet`);
          }}
          lastOrder={lastOrder}
          go={go}
          checkout={() => {
            const total = cart.reduce((a, x) => a + x.qty * x.price, 0);
            const newOrder = {
              id: `MM-${Date.now().toString().slice(-5)}`,
              items: cart,
              total,
              status: 'Placed',
              date: new Date().toLocaleDateString(),
            };
            setOrders([newOrder, ...orders]);
            setWallet((w) => Math.max(0, w - total));
            setLastOrder(newOrder);
            setCart([]);
            setModal('thankyou');
            notify('Order placed!');
          }}
        />
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
