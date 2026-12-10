import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Boxes, Eye, EyeOff, ShieldCheck, ShoppingBag, Sparkles } from 'lucide-react';

export function Brand({ onClick }) {
  return (
    <button type="button" className="brand-button" onClick={onClick}>
      <i><Boxes size={19} /></i>
      <b>stockflow</b>
    </button>
  );
}

export default function Login({ kind, go, login, blocked }) {
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState(kind === 'owner' ? 'maya@mapleandmoss.co' : 'hello@example.com');
  const [password, setPassword] = useState('stockflow2026');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  const owner = kind === 'owner';

  const scrollToLogin = () => {
    document.getElementById('login-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const submit = (e) => {
    e.preventDefault();
    setInfo('');
    if (!email.includes('@') || password.length < 8) {
      return setError('Enter a valid email and at least 8 characters.');
    }
    setError('');
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      login(owner ? 'owner' : 'consumer');
    }, 350);
  };

  const quickDemo = () => {
    setError('');
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      login(owner ? 'owner' : 'consumer');
    }, 250);
  };

  return (
    <div className={`login-page ${owner ? 'owner-login' : 'consumer-login'}`}>
      <header>
        <Brand onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
        <div className="login-header-actions">
          <button type="button" className="scroll-cta-sm" onClick={scrollToLogin}>
            Sign In <ArrowDown size={13} />
          </button>
          <span>
            {owner ? 'OWNER ACCESS' : 'MAPLE & MOSS'} ·{' '}
            <button type="button" onClick={() => go(owner ? '/login/consumer' : '/login/owner')}>
              Switch to {owner ? 'Customer' : 'Owner'}
            </button>
          </span>
        </div>
      </header>

      {/* Hero Section that scrolls to reveal Login */}
      <section className="login-hero anim-fade">
        <div className="login-hero-copy">
          <span className="hero-badge">
            <Sparkles size={13} /> {owner ? 'NEXT-GEN INVENTORY OS' : 'CURATED EVERYDAY LIVING'}
          </span>
          <h1>
            {owner
              ? 'Inventory clarity, crafted for modern teams.'
              : 'Thoughtful objects for slower mornings.'}
          </h1>
          <p>
            {owner
              ? 'Real-time stock telemetry, multi-chart analytics, purchase orders, and live customer order tracking in one control room.'
              : 'Discover small-batch coffee, stoneware, and homeware from independent makers — tracked from our workshop to your door.'}
          </p>
          <div className="hero-actions">
            <button type="button" className="hero-primary-btn" onClick={scrollToLogin}>
              {owner ? 'Open Owner Sign In' : 'Sign In to Shop'} <ArrowDown size={16} />
            </button>
            <button
              type="button"
              className="hero-secondary-btn"
              onClick={() => go(owner ? '/login/consumer' : '/login/owner')}
            >
              Switch to {owner ? 'Customer Store' : 'Owner Console'} <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
        <div className="login-hero-media">
          <img
            src={
              owner
                ? 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80'
                : 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80'
            }
            alt={owner ? 'Modern warehouse and inventory operations' : 'Curated coffee and stoneware'}
          />
          <div className="hero-float-card">
            <ShieldCheck size={16} />
            <div>
              <b>{owner ? '50 SKUs Synced' : 'Live Order Tracking'}</b>
              <small>{owner ? '4 color themes · Real-time alerts' : 'Carbon-neutral delivery'}</small>
            </div>
          </div>
        </div>
      </section>

      <div id="login-section" className="login-layout">
        <section className="login-form-side">
          <span className="login-tag">
            {owner ? <ShieldCheck size={15} /> : <ShoppingBag size={15} />}
            {owner ? 'SECURE STORE ACCESS' : 'A THOUGHTFUL SHOPPING EXPERIENCE'}
          </span>
          <h1>{blocked ? 'Different account needed' : owner ? 'Welcome back.' : 'Find a little lovely.'}</h1>
          <p>
            {owner
              ? 'Sign in to your StockFlow control room to manage inventory, suppliers, and analytics.'
              : 'Sign in to discover, favourite, and order thoughtfully made goods.'}
          </p>

          <form onSubmit={submit}>
            <label>
              Email address
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={owner ? 'maya@mapleandmoss.co' : 'hello@example.com'}
              />
            </label>

            <label>
              Password
              <div className="password-field">
                <input
                  required
                  minLength={8}
                  type={show ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                />
                <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>
                  {show ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              <div className="strength">
                <i style={{ width: `${Math.min(100, password.length * 10)}%` }} />
              </div>
            </label>

            {owner && (
              <label>
                Two-factor code
                <input inputMode="numeric" maxLength={6} placeholder="Optional 6-digit code" />
              </label>
            )}

            <div className="remember">
              <label>
                <input type="checkbox" defaultChecked />
                {owner ? 'Remember this device' : 'Remember me'}
              </label>
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setInfo(`Password reset link sent to ${email || 'your email'} (demo).`);
                }}
              >
                Forgot password?
              </button>
            </div>

            {error && <div className="form-error">{error}</div>}
            {info && <div className="form-info">{info}</div>}

            <button className="login-submit" disabled={busy}>
              {busy ? 'Signing in…' : `Continue as ${owner ? 'owner' : 'customer'}`}
            </button>

            <div className="or"><i />or<i /></div>

            <button className="google" type="button" onClick={quickDemo}>
              <Sparkles size={15} /> Instant Demo {owner ? 'Owner' : 'Customer'} Login
            </button>

            <small className="demo-note">
              Demo credentials pre-filled — click Continue or Instant Demo Login.
            </small>
          </form>

          <div className="switch-role">
            {owner ? 'Shopping with us?' : 'Store owner?'}{' '}
            <button type="button" onClick={() => go(owner ? '/login/consumer' : '/login/owner')}>
              Continue as {owner ? 'customer' : 'owner'} <ArrowUpRight size={14} />
            </button>
          </div>
        </section>

        <aside className="login-promo">
          {owner ? (
            <>
              <div className="grid-pattern" />
              <div className="promo-content">
                <span className="secure-chip"><ShieldCheck size={14} /> SYSTEM SECURE</span>
                <div className="promo-shield"><ShieldCheck size={35} /></div>
                <small>STOCKFLOW CONTROL ROOM</small>
                <h2>Clarity for the<br />whole operation.</h2>
                <p>Inventory, purchasing, and live analytics. One well-considered view.</p>
                <div className="security-message">
                  <ShieldCheck size={16} />
                  <span>
                    <b>Real-time sync active</b>
                    <small>50 SKUs · 6 departments · Live telemetry</small>
                  </span>
                </div>
              </div>
              <footer>STOCKFLOW · OWNER CONSOLE <span>01 / 02</span></footer>
            </>
          ) : (
            <>
              <div className="consumer-collage">
                <div className="collage-vase">✳</div>
                <div className="collage-tag">
                  JUST ARRIVED<br />
                  <b>Little things, made well.</b>
                </div>
                <small>THE EVERYDAY EDIT · NO. 04</small>
              </div>
              <div className="consumer-promo">
                <small>MADE WITH INTENTION</small>
                <h2>A slower sort<br />of shopping.</h2>
                <p>New makers, familiar rituals, and everyday things worth keeping.</p>
                <div className="featured">
                  <span>✳</span>
                  <div>
                    <small>THIS WEEK’S FAVOURITE</small>
                    <b>Stoneware pour-over set</b>
                    <em>Thoughtfully made for your morning</em>
                  </div>
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </>
          )}
        </aside>
      </div>
    </div>
  );
}
