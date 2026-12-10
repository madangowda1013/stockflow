import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BarChart3,
  Bell,
  Boxes,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Command,
  Download,
  Eye,
  EyeOff,
  Grid2X2,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  MoreHorizontal,
  Package,
  Palette,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  SlidersHorizontal,
  Sun,
  TrendingDown,
  TrendingUp,
  Truck,
  X,
  Zap,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Brand } from './Login.jsx';
import { categories } from '../seed.js';

const money = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n || 0);

const PALETTES = {
  emerald: { name: 'Emerald Slate', primary: '#35d8c1', secondary: '#69aef4', soft: 'rgba(53,216,193,0.14)' },
  indigo: { name: 'Royal Indigo', primary: '#818cf8', secondary: '#c084fc', soft: 'rgba(129,140,248,0.16)' },
  sunset: { name: 'Sunset Amber', primary: '#f59e0b', secondary: '#fb7185', soft: 'rgba(245,158,11,0.16)' },
  ocean: { name: 'Oceanic Cyan', primary: '#06b6d4', secondary: '#10b981', soft: 'rgba(6,182,212,0.16)' },
};

const trendSets = {
  '7 days': [
    { day: 'Mon', units: 48, value: 920 },
    { day: 'Tue', units: 62, value: 1180 },
    { day: 'Wed', units: 51, value: 970 },
    { day: 'Thu', units: 79, value: 1460 },
    { day: 'Fri', units: 68, value: 1320 },
    { day: 'Sat', units: 104, value: 2040 },
    { day: 'Sun', units: 89, value: 1790 },
  ],
  '30 days': [
    { day: 'W1', units: 310, value: 5890 },
    { day: 'W2', units: 365, value: 6940 },
    { day: 'W3', units: 342, value: 6410 },
    { day: 'W4', units: 428, value: 8240 },
  ],
  '90 days': [
    { day: 'Oct', units: 1120, value: 21400 },
    { day: 'Nov', units: 1380, value: 26800 },
    { day: 'Dec', units: 1540, value: 30150 },
  ],
};

function Kpi({ title, value, icon: Icon, trend, tone, click, accent }) {
  return (
    <button type="button" className={`kpi ${tone} anim-card`} onClick={click}>
      <div>
        <span>{title}</span>
        <i><Icon size={16} /></i>
      </div>
      <strong>{value}</strong>
      <small className={tone === 'red' || tone === 'amber' ? 'down' : 'up'}>
        {tone === 'red' || tone === 'amber' ? <ArrowDown size={12} /> : <ArrowUpRight size={12} />} {trend}
      </small>
      <div className="kpi-spark">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={[3, 5, 4, 7, 6, 8, 9].map((v, i) => ({ i, v: v + (tone === 'red' ? -i : 0) }))}>
            <Area dataKey="v" type="monotone" stroke={tone === 'red' ? '#ff7378' : accent} fill="transparent" strokeWidth={1.7} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </button>
  );
}

function InventoryTable({ rows, onSelect, adjust, inline, bulk, setBulk, exportCsv, bulkAdjust }) {
  return (
    <div className="table-scroll">
      <table className="stock-table">
        <thead>
          <tr>
            {setBulk && (
              <th>
                <input
                  type="checkbox"
                  aria-label="Select all"
                  checked={rows.length > 0 && bulk.length === rows.length}
                  onChange={(e) => setBulk(e.target.checked ? rows.map((p) => p.id) : [])}
                />
              </th>
            )}
            <th>ITEM</th>
            <th>SKU</th>
            <th>CATEGORY</th>
            <th>ON HAND</th>
            <th>REORDER</th>
            <th>UNIT COST</th>
            <th>STOCK VALUE</th>
            <th>STATUS</th>
            <th>30D TREND</th>
            <th>UPDATED</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => {
            const delta = p.trend[29] - p.trend[0];
            return (
              <tr
                key={p.id}
                className={p.stock === 0 ? 'row-critical' : p.stock <= p.min ? 'row-low' : ''}
                onClick={() => onSelect(p)}
              >
                {setBulk && (
                  <td onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      aria-label={`Select ${p.name}`}
                      checked={bulk.includes(p.id)}
                      onChange={(e) =>
                        setBulk(e.target.checked ? [...bulk, p.id] : bulk.filter((x) => x !== p.id))
                      }
                    />
                  </td>
                )}
                <td>
                  <div className="item-cell">
                    <i>{p.category[0]}</i>
                    <span>
                      <b>{p.name}</b>
                      <small>{p.supplier}</small>
                    </span>
                  </div>
                </td>
                <td className="mono">{p.sku}</td>
                <td>{p.category}</td>
                <td className="qty-cell" onClick={(e) => e.stopPropagation()}>
                  <button type="button" onClick={() => adjust(p, -1)} aria-label="Decrease stock">−</button>
                  <input
                    aria-label={`Quantity ${p.name}`}
                    type="number"
                    min="0"
                    value={p.stock}
                    readOnly={!inline}
                    onChange={(e) => inline?.(p, { stock: Math.max(0, +e.target.value) }, 'Inline quantity edit')}
                  />
                  <button type="button" onClick={() => adjust(p, 1)} aria-label="Increase stock">+</button>
                </td>
                <td
                  contentEditable={!!inline}
                  suppressContentEditableWarning
                  className="mono"
                  onBlur={(e) => {
                    const v = +e.currentTarget.textContent;
                    if (v >= 0 && v !== p.min) inline?.(p, { min: v }, 'Reorder point updated');
                  }}
                >
                  {p.min}
                </td>
                <td
                  contentEditable={!!inline}
                  suppressContentEditableWarning
                  className="mono"
                  onBlur={(e) => {
                    const v = +e.currentTarget.textContent.replace('$', '');
                    if (v >= 0 && v !== p.cost) inline?.(p, { cost: v }, 'Unit cost updated');
                  }}
                >
                  ${p.cost.toFixed(2)}
                </td>
                <td className="mono">{money(p.cost * p.stock)}</td>
                <td>
                  <span
                    className={`stock-status ${
                      p.stock === 0 ? 'out' : p.stock <= p.min ? 'low' : p.stock > p.min * 5 ? 'over' : 'healthy'
                    }`}
                  >
                    <i />
                    {p.stock === 0 ? 'Out of stock' : p.stock <= p.min ? 'Low stock' : p.stock > p.min * 5 ? 'Overstocked' : 'Healthy'}
                  </span>
                </td>
                <td>
                  <span className={`trend-badge ${delta >= 0 ? 'up' : 'down'}`}>
                    {delta >= 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                    {delta >= 0 ? `+${delta}` : delta}
                  </span>
                </td>
                <td className="muted">Today</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {setBulk && bulk.length > 0 && (
        <div className="bulkbar">
          <span>{bulk.length} selected</span>
          <button type="button" onClick={() => { bulkAdjust(bulk, 5); setBulk([]); }}>Adjust +5</button>
          <button type="button" onClick={() => { exportCsv(bulk); setBulk([]); }}>Export selected</button>
          <button type="button" onClick={() => setBulk([])}>Clear</button>
        </div>
      )}
    </div>
  );
}

function SettingsPage({ notify, storeName, setStoreName, paletteKey, setPaletteKey }) {
  const [name, setName] = useState(storeName);
  const [currency, setCurrency] = useState('USD');
  const [reorder, setReorder] = useState(10);

  return (
    <div className="settings-form">
      <label>
        Store name
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        Currency
        <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
          <option>USD</option>
          <option>INR</option>
          <option>EUR</option>
        </select>
      </label>
      <label>
        Default reorder point
        <input type="number" value={reorder} onChange={(e) => setReorder(+e.target.value)} />
      </label>
      <label>
        Color theme
        <select value={paletteKey} onChange={(e) => setPaletteKey(e.target.value)}>
          {Object.entries(PALETTES).map(([k, v]) => (
            <option key={k} value={k}>{v.name}</option>
          ))}
        </select>
      </label>
      <label>
        Owner access
        <span className="access-status">
          <ShieldCheck size={15} /> Two-factor authentication enabled
        </span>
      </label>
      <button
        type="button"
        className="button primary"
        onClick={() => {
          setStoreName(name || 'Maple & Moss');
          notify('Store settings saved');
        }}
      >
        Save settings
      </button>
    </div>
  );
}

export default function OwnerDashboard({
  products,
  setProducts,
  audit,
  setAudit,
  orders,
  setOrders,
  page,
  setPage,
  go,
  dark,
  setDark,
  setDrawer,
  setModal,
  exportCsv,
  log,
  notify,
  signOut,
}) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All items');
  const [selected, setSelected] = useState([]);
  const [mobile, setMobile] = useState(false);
  const [chartMode, setChartMode] = useState('Units');
  const [chartType, setChartType] = useState('Area');
  const [timeframe, setTimeframe] = useState('7 days');
  const [storeName, setStoreName] = useState('Maple & Moss');
  const [storeMenu, setStoreMenu] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [paletteKey, setPaletteKey] = useState('emerald');

  const palette = PALETTES[paletteKey] || PALETTES.emerald;
  const axisTickColor = dark ? '#9aa9ba' : '#334155';
  const gridStroke = dark ? '#ffffff14' : '#0f172a14';
  const tooltipStyle = dark
    ? { background: '#17243a', border: '1px solid #35445b', borderRadius: 9, color: '#fff' }
    : { background: '#ffffff', border: '1px solid #cbd5e1', borderRadius: 9, color: '#0f172a' };

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        document.getElementById('global-search')?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const low = products.filter((p) => p.stock > 0 && p.stock <= p.min).length;
  const out = products.filter((p) => p.stock === 0).length;
  const healthyCount = products.filter((p) => p.stock > p.min).length;
  const overCount = products.filter((p) => p.stock > p.min * 5).length;
  const value = products.reduce((a, p) => a + p.stock * p.cost, 0);

  const filtered = useMemo(
    () =>
      products
        .filter(
          (p) =>
            [p.name, p.sku, p.category, p.supplier].join(' ').toLowerCase().includes(query.toLowerCase()) &&
            (filter === 'All items' ||
              (filter === 'Low stock' && p.stock > 0 && p.stock <= p.min) ||
              (filter === 'Out of stock' && p.stock === 0) ||
              (filter === 'Healthy' && p.stock > p.min) ||
              (filter === 'Public' && p.public))
        )
        .sort((a, b) => a.name.localeCompare(b.name)),
    [products, query, filter]
  );

  const categoryBreakdown = useMemo(
    () =>
      categories.map((cat) => {
        const items = products.filter((p) => p.category === cat);
        return {
          name: cat.split(' ')[0],
          value: items.reduce((a, p) => a + p.stock * p.cost, 0),
          units: items.reduce((a, p) => a + p.stock, 0),
        };
      }),
    [products]
  );

  const healthPieData = [
    { name: 'Healthy', value: healthyCount, color: palette.primary },
    { name: 'Low stock', value: low, color: '#f3b64c' },
    { name: 'Out of stock', value: out, color: '#ee7278' },
  ];

  const navGroups = [
    [
      'OVERVIEW',
      [
        ['Dashboard', LayoutDashboard],
        ['Inventory', Boxes],
        ['Products', Package],
        ['Categories', Grid2X2],
      ],
    ],
    [
      'OPERATIONS',
      [
        ['Suppliers', Truck],
        ['Purchase Orders', ShoppingBag],
        ['Sales', ShoppingCart],
      ],
    ],
    [
      'INSIGHTS',
      [
        ['Reports', BarChart3],
        ['Audit Log', ClipboardList],
        ['Settings', Settings],
      ],
    ],
  ];

  const cyclePalette = () => {
    const keys = Object.keys(PALETTES);
    const next = keys[(keys.indexOf(paletteKey) + 1) % keys.length];
    setPaletteKey(next);
    notify(`Theme: ${PALETTES[next].name}`);
  };

  return (
    <div
      className={dark ? 'owner dark' : 'owner light'}
      style={{
        '--sf-accent': palette.primary,
        '--sf-accent-2': palette.secondary,
        '--sf-accent-soft': palette.soft,
      }}
    >
      <aside className={mobile ? 'sidebar open' : 'sidebar'}>
        <div className="brand">
          <Brand onClick={() => go('/dashboard', 'Dashboard')} />
          <button type="button" className="close-mobile" onClick={() => setMobile(false)} aria-label="Close menu">
            <X />
          </button>
        </div>

        <div className="store-switch-wrap">
          <button type="button" className="store-switch" onClick={() => setStoreMenu(!storeMenu)}>
            <i>{storeName[0]}</i>
            <span>
              <b>{storeName}</b>
              <small>Owner workspace</small>
            </span>
            <ChevronDown size={15} />
          </button>
          {storeMenu && (
            <div className="store-dropdown">
              {['Maple & Moss', 'Northstar Warehouse'].map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => {
                    setStoreName(s);
                    setStoreMenu(false);
                    notify(`Switched to ${s}`);
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        <nav>
          {navGroups.map(([g, items]) => (
            <section key={g}>
              <label>{g}</label>
              {items.map(([n, Icon]) => (
                <button
                  type="button"
                  key={n}
                  className={page === n ? 'nav active' : 'nav'}
                  onClick={() => {
                    go(n === 'Dashboard' ? '/dashboard' : `/dashboard/${n.toLowerCase().replaceAll(' ', '-')}`, n);
                    setMobile(false);
                  }}
                >
                  <Icon size={17} />
                  <span>{n}</span>
                  {n === 'Inventory' && low + out > 0 && <i>{low + out}</i>}
                </button>
              ))}
            </section>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="secure-note">
            <ShieldCheck size={16} />
            <span>
              <b>Owner workspace</b>
              <small>Live telemetry active</small>
            </span>
          </div>
          <button type="button" className="nav signout" onClick={signOut}>
            <LogOut size={16} />
            <span>Sign out</span>
          </button>
          <button
            type="button"
            className="profile"
            onClick={() => {
              setPage('Settings');
              setMobile(false);
            }}
          >
            <i>MS</i>
            <span>
              <b>Maya Shah</b>
              <small>Store owner</small>
            </span>
            <MoreHorizontal size={17} />
          </button>
        </div>
      </aside>

      <main className="owner-main">
        <header className="topbar">
          <button type="button" className="hamb" onClick={() => setMobile(!mobile)} aria-label="Open menu">
            <Menu />
          </button>
          <div className="crumb">
            {storeName} <ChevronRight size={14} />
            <b>{page}</b>
          </div>
          <div className="top-actions">
            <button
              type="button"
              className="command"
              onClick={() => document.getElementById('global-search')?.focus()}
              title="Focus search (Ctrl+K)"
            >
              <Command size={13} /> K
            </button>
            <div className="global-search">
              <Search size={15} />
              <input
                id="global-search"
                placeholder="Search inventory…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button
              type="button"
              className="icon"
              aria-label="Switch color palette"
              title={`Theme: ${palette.name} (click to switch)`}
              onClick={cyclePalette}
            >
              <Palette size={17} />
            </button>
            <button type="button" className="icon" aria-label="Toggle theme" onClick={() => setDark(!dark)}>
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <div className="notif-wrap">
              <button
                type="button"
                className="icon"
                aria-label="Stock alerts"
                onClick={() => setNotifOpen(!notifOpen)}
              >
                <Bell size={17} />
                <i className="bell-count">{low + out}</i>
              </button>
              {notifOpen && (
                <div className="notif-popover">
                  <div className="notif-head">
                    <b>Stock alerts ({low + out})</b>
                    <button type="button" onClick={() => setNotifOpen(false)}><X size={14} /></button>
                  </div>
                  {products
                    .filter((p) => p.stock <= p.min)
                    .slice(0, 4)
                    .map((p) => (
                      <button
                        type="button"
                        key={p.id}
                        className="notif-item"
                        onClick={() => {
                          setDrawer(p);
                          setNotifOpen(false);
                        }}
                      >
                        <span className={p.stock === 0 ? 'dot-out' : 'dot-low'} />
                        <div>
                          <b>{p.name}</b>
                          <small>{p.stock === 0 ? 'Out of stock' : `${p.stock} left (min ${p.min})`}</small>
                        </div>
                      </button>
                    ))}
                  <button
                    type="button"
                    className="notif-all"
                    onClick={() => {
                      setPage('Inventory');
                      setFilter('Low stock');
                      setNotifOpen(false);
                    }}
                  >
                    View all alerts →
                  </button>
                </div>
              )}
            </div>
            <span className="avatar">MS</span>
          </div>
        </header>

        <div className="owner-content">
          <div className="page-title anim-fade">
            <div>
              <div className="eyebrow">
                WEDNESDAY, 10 DECEMBER 2026 <span className="live-dot">● LIVE</span>
              </div>
              <h1>{page === 'Dashboard' ? 'Inventory, in good order.' : page}</h1>
              <p>
                {page === 'Dashboard'
                  ? 'A clear view of your stock, sales, and what needs attention.'
                  : `Manage ${page.toLowerCase()} for ${storeName}.`}
              </p>
            </div>
            <div className="title-actions">
              <button type="button" className="button" onClick={() => exportCsv()}>
                <Download size={15} /> Export
              </button>
              <button type="button" className="button primary" onClick={() => setModal('add')}>
                <Plus size={16} /> Add item
              </button>
            </div>
          </div>

          {page === 'Dashboard' && (
            <>
              <div className="kpis">
                <Kpi
                  title="Total SKUs tracked"
                  value={products.length}
                  icon={Package}
                  trend="8.4%"
                  tone="cyan"
                  accent={palette.primary}
                  click={() => setPage('Inventory')}
                />
                <Kpi
                  title="Total inventory value"
                  value={money(value)}
                  icon={Boxes}
                  trend="4.2%"
                  tone="blue"
                  accent={palette.secondary}
                  click={() => setPage('Reports')}
                />
                <Kpi
                  title="Low-stock alerts"
                  value={low}
                  icon={AlertTriangle}
                  trend="View items"
                  tone="amber"
                  accent={palette.primary}
                  click={() => {
                    setPage('Inventory');
                    setFilter('Low stock');
                  }}
                />
                <Kpi
                  title="Out-of-stock items"
                  value={out}
                  icon={Activity}
                  trend="View items"
                  tone="red"
                  accent={palette.primary}
                  click={() => {
                    setPage('Inventory');
                    setFilter('Out of stock');
                  }}
                />
              </div>

              <div className="dashboard-grid">
                <section className="glass trend-card anim-card">
                  <div className="section-head">
                    <div>
                      <span className="kicker">STOCK MOVEMENT</span>
                      <h2>Inventory, over time</h2>
                      <p>On-hand movement across your catalogue</p>
                    </div>
                    <div className="chart-controls-row">
                      <div className="segmented">
                        {['Area', 'Bar', 'Line'].map((t) => (
                          <button
                            type="button"
                            key={t}
                            className={chartType === t ? 'selected' : ''}
                            onClick={() => setChartType(t)}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                      <div className="segmented">
                        <button
                          type="button"
                          className={chartMode === 'Units' ? 'selected' : ''}
                          onClick={() => setChartMode('Units')}
                        >
                          Units
                        </button>
                        <button
                          type="button"
                          className={chartMode === 'Value' ? 'selected' : ''}
                          onClick={() => setChartMode('Value')}
                        >
                          Value ($)
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="trend-summary">
                    <b>{chartMode === 'Units' ? '1,284 units' : money(value)}</b>
                    <span>
                      <ArrowUpRight size={14} /> 6.2% <small>vs previous period</small>
                    </span>
                    <select value={timeframe} onChange={(e) => setTimeframe(e.target.value)} aria-label="Timeframe">
                      <option>7 days</option>
                      <option>30 days</option>
                      <option>90 days</option>
                    </select>
                  </div>
                  <div className="hero-chart">
                    <ResponsiveContainer width="100%" height="100%">
                      {chartType === 'Bar' ? (
                        <BarChart data={trendSets[timeframe]}>
                          <CartesianGrid stroke={gridStroke} vertical={false} />
                          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: axisTickColor, fontSize: 11 }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fill: axisTickColor, fontSize: 10 }} />
                          <Tooltip contentStyle={tooltipStyle} />
                          <Bar
                            dataKey={chartMode === 'Units' ? 'units' : 'value'}
                            fill={palette.primary}
                            radius={[6, 6, 0, 0]}
                          />
                        </BarChart>
                      ) : chartType === 'Line' ? (
                        <LineChart data={trendSets[timeframe]}>
                          <CartesianGrid stroke={gridStroke} vertical={false} />
                          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: axisTickColor, fontSize: 11 }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fill: axisTickColor, fontSize: 10 }} />
                          <Tooltip contentStyle={tooltipStyle} />
                          <Line
                            type="monotone"
                            dataKey={chartMode === 'Units' ? 'units' : 'value'}
                            stroke={palette.primary}
                            strokeWidth={2.5}
                            dot={{ r: 4, fill: palette.primary }}
                          />
                        </LineChart>
                      ) : (
                        <AreaChart data={trendSets[timeframe]}>
                          <defs>
                            <linearGradient id="stockFill" x1="0" y1="0" x2="0" y2="1">
                              <stop stopColor={palette.primary} stopOpacity={0.32} />
                              <stop offset="100%" stopColor={palette.primary} stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid stroke={gridStroke} vertical={false} />
                          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: axisTickColor, fontSize: 11 }} />
                          <YAxis axisLine={false} tickLine={false} tick={{ fill: axisTickColor, fontSize: 10 }} />
                          <Tooltip contentStyle={tooltipStyle} />
                          <Area
                            type="monotone"
                            dataKey={chartMode === 'Units' ? 'units' : 'value'}
                            stroke={palette.primary}
                            strokeWidth={2.5}
                            fill="url(#stockFill)"
                            activeDot={{ r: 5, fill: palette.primary }}
                          />
                        </AreaChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                </section>

                <section className="glass health-card anim-card">
                  <div className="section-head">
                    <div>
                      <span className="kicker">INVENTORY HEALTH</span>
                      <h2>Stock status</h2>
                    </div>
                    <button type="button" className="icon-ghost" onClick={() => setPage('Reports')} aria-label="View reports">
                      <MoreHorizontal size={18} />
                    </button>
                  </div>
                  <div className="health-donut-wrap">
                    <ResponsiveContainer width="100%" height={160}>
                      <PieChart>
                        <Pie
                          data={healthPieData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={48}
                          outerRadius={66}
                          paddingAngle={3}
                          stroke="none"
                        >
                          {healthPieData.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={tooltipStyle} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="donut-center">
                      <b>{Math.round((healthyCount / products.length) * 100)}%</b>
                      <small>healthy</small>
                    </div>
                  </div>
                  <div className="health-legend">
                    <button type="button" onClick={() => { setPage('Inventory'); setFilter('Healthy'); }}>
                      <i className="healthy" />Healthy <b>{healthyCount}</b>
                    </button>
                    <button type="button" onClick={() => { setPage('Inventory'); setFilter('Low stock'); }}>
                      <i className="low" />Low stock <b>{low}</b>
                    </button>
                    <button type="button" onClick={() => { setPage('Inventory'); setFilter('Out of stock'); }}>
                      <i className="out" />Out of stock <b>{out}</b>
                    </button>
                    <button type="button" onClick={() => { setPage('Inventory'); setFilter('All items'); }}>
                      <i className="inbound" />Overstocked <b>{overCount}</b>
                    </button>
                  </div>
                </section>
              </div>

              <div className="lower-grid">
                <section className="glass table-card anim-card">
                  <div className="section-head">
                    <div>
                      <span className="kicker">LIVE CATALOGUE</span>
                      <h2>Inventory</h2>
                      <p>{products.length} tracked items</p>
                    </div>
                    <button type="button" className="text-link" onClick={() => setPage('Inventory')}>
                      View all <ChevronRight size={15} />
                    </button>
                  </div>
                  <InventoryTable
                    rows={products.slice(0, 6)}
                    onSelect={setDrawer}
                    adjust={(p, n) => log(p, { stock: Math.max(0, p.stock + n) }, 'Quick stock adjustment')}
                  />
                </section>

                <section className="glass velocity-card anim-card">
                  <div className="section-head">
                    <div>
                      <span className="kicker">MOVEMENT</span>
                      <h2>Stock velocity</h2>
                      <p>Fast-moving items this week</p>
                    </div>
                    <button type="button" className="icon-ghost" onClick={() => setPage('Inventory')} aria-label="View velocity">
                      <MoreHorizontal size={18} />
                    </button>
                  </div>
                  <div className="velocity-chart">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={products.slice(0, 6).map((p) => ({
                          name: p.name.split(' ')[0],
                          units: Math.max(4, Math.round(p.trend[29] / 5)),
                        }))}
                        layout="vertical"
                        margin={{ left: 0, right: 14 }}
                      >
                        <XAxis type="number" hide />
                        <YAxis
                          dataKey="name"
                          type="category"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: axisTickColor, fontSize: 11, fontWeight: 500 }}
                          width={76}
                        />
                        <Tooltip contentStyle={tooltipStyle} />
                        <Bar dataKey="units" radius={[0, 5, 5, 0]}>
                          {products.slice(0, 6).map((p, i) => (
                            <Cell key={p.id} fill={i === 0 ? palette.primary : palette.secondary} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="velocity-note">
                    <Zap size={14} /> <span><b>{products[0].name}</b> is moving steadily this week.</span>
                  </div>
                </section>
              </div>

              <section className="glass category-chart-card anim-card">
                <div className="section-head">
                  <div>
                    <span className="kicker">DEPARTMENT ANALYTICS</span>
                    <h2>Category valuation vs. unit count</h2>
                    <p>Combined bar &amp; line comparison across all 6 departments</p>
                  </div>
                  <button type="button" className="button small" onClick={() => setPage('Categories')}>
                    View departments <ArrowUpRight size={14} />
                  </button>
                </div>
                <div className="composed-chart-box">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={categoryBreakdown}>
                      <CartesianGrid stroke={gridStroke} vertical={false} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: axisTickColor, fontSize: 11 }} />
                      <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: axisTickColor, fontSize: 10 }} />
                      <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: axisTickColor, fontSize: 10 }} />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Bar yAxisId="left" dataKey="value" name="Value ($)" fill={palette.secondary} radius={[6, 6, 0, 0]} />
                      <Line yAxisId="right" type="monotone" dataKey="units" name="Units" stroke={palette.primary} strokeWidth={2.5} dot={{ r: 4 }} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </section>

              <section className="glass ops-hub anim-card">
                <div className="section-head">
                  <div>
                    <span className="kicker">OPERATIONS HUB</span>
                    <h2>Important actions &amp; order tracking</h2>
                    <p>Quickly jump to order tracking, purchase orders, and store controls</p>
                  </div>
                </div>
                <div className="ops-hub-grid">
                  <button type="button" className="ops-tile" onClick={() => setPage('Sales')}>
                    <ShoppingCart size={20} />
                    <div>
                      <b>Track Customer Orders</b>
                      <small>{orders.length} active orders</small>
                    </div>
                    <ArrowUpRight size={15} />
                  </button>
                  <button type="button" className="ops-tile" onClick={() => setPage('Purchase Orders')}>
                    <Truck size={20} />
                    <div>
                      <b>Receive Purchase Orders</b>
                      <small>{low + out} items need restock</small>
                    </div>
                    <ArrowUpRight size={15} />
                  </button>
                  <button type="button" className="ops-tile" onClick={() => setPage('Products')}>
                    <Package size={20} />
                    <div>
                      <b>Visual Product Catalogue</b>
                      <small>{products.length} SKUs · margins &amp; visibility</small>
                    </div>
                    <ArrowUpRight size={15} />
                  </button>
                  <button type="button" className="ops-tile" onClick={() => setPage('Audit Log')}>
                    <ClipboardList size={20} />
                    <div>
                      <b>Review Audit Trail</b>
                      <small>{audit.length} recorded changes</small>
                    </div>
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </section>

              <section className="glass reorder-card anim-card">
                <div className="section-head">
                  <div>
                    <span className="kicker">REORDER QUEUE</span>
                    <h2>
                      Needs your attention <span className="counter">{low + out}</span>
                    </h2>
                    <p>Items to replenish before they run dry.</p>
                  </div>
                  <button type="button" className="button small" onClick={() => setPage('Purchase Orders')}>
                    Create purchase order <ArrowUpRight size={14} />
                  </button>
                </div>
                {products
                  .filter((p) => p.stock <= p.min)
                  .slice(0, 5)
                  .map((p) => (
                    <div className="reorder-row" key={p.id}>
                      <span className={p.stock === 0 ? 'pill-out' : 'pill-low'}>
                        {p.stock === 0 ? 'Out of stock' : 'Low stock'}
                      </span>
                      <b>{p.name}</b>
                      <span>{p.supplier}</span>
                      <strong>
                        {p.stock} <small>on hand</small>
                      </strong>
                      <button type="button" onClick={() => setDrawer(p)}>
                        Review <ChevronRight size={14} />
                      </button>
                    </div>
                  ))}
              </section>
            </>
          )}

          {page === 'Inventory' && (
            <section className="glass inventory-page anim-fade">
              <div className="section-head">
                <div>
                  <span className="kicker">STOCK CONTROL</span>
                  <h2>
                    Inventory <span className="counter">{filtered.length}</span>
                  </h2>
                  <p>Edit quantities, reorder points, and unit costs directly in the table.</p>
                </div>
                <button type="button" className="button" onClick={() => exportCsv()}>
                  <Download size={15} /> Export CSV
                </button>
              </div>
              <div className="toolbar">
                <div className="table-search">
                  <Search size={15} />
                  <input
                    placeholder="Search product, SKU, supplier…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
                <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                  <option>All items</option>
                  <option>Low stock</option>
                  <option>Out of stock</option>
                  <option>Healthy</option>
                  <option>Public</option>
                </select>
                <button type="button" className="button" onClick={() => setFilter('All items')}>
                  <SlidersHorizontal size={14} /> Reset filters
                </button>
              </div>
              <InventoryTable
                rows={filtered}
                onSelect={setDrawer}
                adjust={(p, n) => log(p, { stock: Math.max(0, p.stock + n) }, 'Quick stock adjustment')}
                inline={(p, next, a) => log(p, next, a)}
                bulk={selected}
                setBulk={setSelected}
                bulkAdjust={(ids, delta) => {
                  const chosen = products.filter((p) => ids.includes(p.id));
                  setProducts(
                    products.map((p) => (ids.includes(p.id) ? { ...p, stock: Math.max(0, p.stock + delta) } : p))
                  );
                  setAudit([
                    ...chosen.map((p) => ({
                      id: Date.now() + p.id,
                      product: p.name,
                      sku: p.sku,
                      user: 'Maya Shah',
                      action: 'Bulk stock adjustment',
                      before: p.stock,
                      after: Math.max(0, p.stock + delta),
                      time: new Date().toLocaleString(),
                    })),
                    ...audit,
                  ]);
                  notify('Bulk stock adjusted');
                }}
                exportCsv={exportCsv}
              />
            </section>
          )}

          {page === 'Products' && (
            <section className="glass inventory-page anim-fade">
              <div className="section-head">
                <div>
                  <span className="kicker">VISUAL MERCHANDISING</span>
                  <h2>
                    Products <span className="counter">{filtered.length}</span>
                  </h2>
                  <p>Retail pricing, profit margins, and storefront visibility.</p>
                </div>
                <button type="button" className="button primary" onClick={() => setModal('add')}>
                  <Plus size={15} /> New product
                </button>
              </div>
              <div className="products-grid">
                {filtered.map((p) => {
                  const margin = Math.round(((p.price - p.cost) / Math.max(1, p.price)) * 100);
                  return (
                    <article key={p.id} className="product-card anim-card" onClick={() => setDrawer(p)}>
                      <div className="product-card-top">
                        <span className="sku-tag">{p.sku}</span>
                        <button
                          type="button"
                          className={`vis-pill ${p.public ? 'pub' : 'hid'}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            log(p, { public: !p.public }, p.public ? 'Hidden from store' : 'Published to store');
                          }}
                        >
                          {p.public ? <Eye size={12} /> : <EyeOff size={12} />}
                          {p.public ? 'Public' : 'Hidden'}
                        </button>
                      </div>
                      <b>{p.name}</b>
                      <small>{p.category} · {p.supplier}</small>
                      <div className="product-card-metrics">
                        <div><span>Retail</span><strong>{money(p.price)}</strong></div>
                        <div><span>Cost</span><strong>{money(p.cost)}</strong></div>
                        <div><span>Margin</span><strong className="margin-val">{margin}%</strong></div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {page === 'Audit Log' && (
            <section className="glass inventory-page anim-fade">
              <div className="section-head">
                <div>
                  <span className="kicker">CHANGE HISTORY</span>
                  <h2>Audit log</h2>
                  <p>Stock edits with an operator and before/after quantities.</p>
                </div>
              </div>
              {audit.length ? (
                <div className="audit-list">
                  {audit.map((a) => (
                    <div key={a.id}>
                      <Activity size={16} />
                      <span>
                        <b>{a.action}</b>
                        <small>{a.product} · {a.sku}</small>
                      </span>
                      <strong>{a.before} → {a.after}</strong>
                      <span>{a.user}</span>
                      <time>{a.time}</time>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <ClipboardList size={28} />
                  <b>No changes recorded yet</b>
                  <span>Stock edits will appear here with an audit trail.</span>
                </div>
              )}
            </section>
          )}

          {page === 'Purchase Orders' && (
            <section className="glass inventory-page anim-fade">
              <div className="section-head">
                <div>
                  <span className="kicker">INBOUND STOCK</span>
                  <h2>Purchase orders</h2>
                  <p>Suggested replenishment based on current stock levels.</p>
                </div>
                <button type="button" className="button primary" onClick={() => setModal('purchase')}>
                  <Plus size={15} /> New purchase order
                </button>
              </div>
              {products
                .filter((p) => p.stock <= p.min)
                .map((p, i) => (
                  <div className="po-row" key={p.id}>
                    <span>PO-{String(241 + i).padStart(4, '0')}</span>
                    <b>
                      {p.supplier}
                      <small>{p.name} · suggested {Math.max(10, p.min * 2)} units</small>
                    </b>
                    <i>Draft</i>
                    <button
                      type="button"
                      className="button small"
                      onClick={() => {
                        log(p, { stock: p.stock + Math.max(10, p.min * 2) }, 'Purchase order received');
                        notify('Purchase order received');
                      }}
                    >
                      Receive
                    </button>
                  </div>
                ))}
            </section>
          )}

          {['Categories', 'Suppliers', 'Sales', 'Reports', 'Settings'].includes(page) && (
            <section className="glass inventory-page anim-fade">
              <div className="section-head">
                <div>
                  <span className="kicker">STOCKFLOW INSIGHTS</span>
                  <h2>{page}</h2>
                  <p>Live information from the current product catalogue.</p>
                </div>
              </div>
              {page === 'Reports' ? (
                <div className="report-grid">
                  <article className="report-card"><span>Inventory valuation</span><b>{money(value)}</b><small>At unit cost</small></article>
                  <article className="report-card"><span>Low stock items</span><b>{low}</b><small>At reorder point</small></article>
                  <article className="report-card"><span>Slow moving</span><b>{products.filter((p) => p.trend[29] < p.min / 2).length}</b><small>Based on 30-day trend</small></article>
                  <article className="report-card"><span>Public catalogue</span><b>{products.filter((p) => p.public).length}</b><small>Visible to customers</small></article>
                </div>
              ) : page === 'Settings' ? (
                <SettingsPage
                  notify={notify}
                  storeName={storeName}
                  setStoreName={setStoreName}
                  paletteKey={paletteKey}
                  setPaletteKey={setPaletteKey}
                />
              ) : page === 'Sales' ? (
                <div className="owner-orders-list">
                  {orders.map((o) => {
                    const steps = ['Placed', 'Packed', 'Shipped', 'Delivered'];
                    const idx = steps.indexOf(o.status || 'Placed');
                    const nextStatus = steps[idx + 1];
                    return (
                      <div className="owner-order-row" key={o.id}>
                        <div>
                          <b>Order {o.id}</b>
                          <small>{o.customer || 'Customer'} · {o.date} · {o.items.length} items</small>
                        </div>
                        <span className={`order-badge ${o.status.toLowerCase()}`}>{o.status}</span>
                        <strong>{money(o.total)}</strong>
                        {nextStatus ? (
                          <button
                            type="button"
                            className="button small primary"
                            onClick={() => {
                              setOrders(orders.map((x) => (x.id === o.id ? { ...x, status: nextStatus } : x)));
                              notify(`Order ${o.id} marked as ${nextStatus}`);
                            }}
                          >
                            Mark {nextStatus}
                          </button>
                        ) : (
                          <span className="muted">Completed</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="directory">
                  {(page === 'Categories'
                    ? categories
                    : ['Juniper & Co.', 'Northstar Supply', 'Form & Field', 'Kanso Trading']
                  ).map((x, i) => (
                    <article key={x}>
                      <span>{page === 'Categories' ? <Grid2X2 /> : <Truck />}</span>
                      <b>{x}</b>
                      <small>
                        {page === 'Categories'
                          ? `${products.filter((p) => p.category === x).length} products`
                          : `${products.filter((p) => p.supplier === x).length} products · ${7 + i * 2} day lead`}
                      </small>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          <footer className="owner-footer">
            <div className="owner-footer-left">
              <span className="status-pill"><i /> All systems operational</span>
              <span>StockFlow v2.4 · {products.length} SKUs synced</span>
            </div>
            <div className="owner-footer-actions">
              <button type="button" onClick={() => exportCsv()}>
                <Download size={13} /> Export CSV
              </button>
              <button type="button" onClick={() => setPage('Audit Log')}>
                <ClipboardList size={13} /> Audit Log
              </button>
              <button type="button" onClick={() => setPage('Settings')}>
                <Settings size={13} /> Settings
              </button>
              <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                Top <ArrowUp size={13} />
              </button>
            </div>
          </footer>
        </div>
      </main>

      {mobile && <div className="scrim" onClick={() => setMobile(false)} />}
    </div>
  );
}
