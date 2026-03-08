// src/components/ProductCard.jsx
import { Link } from 'react-router-dom';
import { useWishlist } from '../state/WishlistContext';

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

export default function ProductCard({ product }) {
  const { wishlist, toggle } = useWishlist();
  const saved = wishlist.some((w) => w.id === product.id);

  return (
    <article className="card" style={{ overflow: 'hidden', position: 'relative' }}>
      <button
        onClick={(e) => { e.preventDefault(); toggle(product); }}
        aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
        style={{
          position: 'absolute',
          right: 10,
          top: 10,
          zIndex: 5,
          border: 'none',
          background: saved ? 'rgba(124,92,255,0.95)' : 'rgba(255,255,255,0.04)',
          color: saved ? '#fff' : 'var(--text)',
          padding: '6px 8px',
          borderRadius: 8,
          cursor: 'pointer',
        }}
      >
        {saved ? '♥' : '♡'}
      </button>

      <Link to={`/products/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div style={{ aspectRatio: '4 / 3', background: 'rgba(255,255,255,0.03)' }}>
          <img src={product.image} alt={product.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>

        <div style={{ padding: 12, display: 'grid', gap: 6 }}>
          <div style={{ fontWeight: 900, letterSpacing: -0.2 }}>{product.title}</div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <span style={{ fontWeight: 900 }}>{formatMoney(product.price)}</span>
            <span style={{ fontSize: 13, opacity: 0.8 }}>⭐ {product.rating}</span>
          </div>

          <div style={{ fontSize: 12, opacity: 0.7 }}>{product.category}</div>
        </div>
      </Link>
    </article>
  );
}