import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../state/CartContext';
import { useAuth } from '../auth/AuthContext';

const linkStyle = ({ isActive }) => ({
  textDecoration: 'none',
  fontWeight: 800,
  opacity: isActive ? 1 : 0.7,
});

export default function Navbar() {
  const { itemCount } = useCart();
  const { isAuthed, user, logout } = useAuth();
  const navigate = useNavigate();

  const [query, setQuery] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    navigate('/products');
  }

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 30,
        backdropFilter: 'blur(12px)',
        background: 'rgba(11, 12, 16, 0.75)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="container">
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
            padding: '14px 0',
          }}
        >
          {/* Brand */}
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              textDecoration: 'none',
              fontWeight: 950,
              letterSpacing: 0.2,
            }}
          >
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                display: 'grid',
                placeItems: 'center',
                background: 'rgba(124,92,255,0.25)',
                border: '1px solid rgba(124,92,255,0.6)',
                fontWeight: 900,
              }}
            >
              S
            </span>
            <span>
              <span style={{ color: 'var(--brand)' }}>Shop</span>Lite
            </span>
          </Link>

          {/* Search */}
          <form
            onSubmit={handleSubmit}
            style={{
              flex: 1,
              maxWidth: 520,
              display: 'flex',
              gap: 10,
            }}
          >
            <input
              className="input"
              placeholder="Search products…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="button buttonPrimary" type="submit">
              Search
            </button>
          </form>

          {/* Right side links */}
          <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
            <NavLink to="/" end style={linkStyle}>
              Home
            </NavLink>

            <NavLink to="/products" style={linkStyle}>
              Products
            </NavLink>

            <NavLink to="/cart" style={linkStyle}>
              Cart
              {itemCount > 0 && (
                <span
                  style={{
                    marginLeft: 6,
                    padding: '2px 7px',
                    borderRadius: 999,
                    fontSize: 11,
                    fontWeight: 900,
                    background: 'rgba(124,92,255,0.25)',
                    border: '1px solid rgba(124,92,255,0.6)',
                  }}
                >
                  {itemCount}
                </span>
              )}
            </NavLink>

            {/* Auth */}
            {isAuthed ? (
              <>
                <span style={{ fontSize: 13, opacity: 0.75 }}>
                  {user?.email}
                </span>

                <button
                  className="button"
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLink to="/login" style={linkStyle}>
                Login
              </NavLink>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}