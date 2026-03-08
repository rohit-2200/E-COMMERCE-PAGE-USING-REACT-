// src/pages/ProductDetails.jsx
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useCart } from '../state/CartContext';
import { useWishlist } from '../state/WishlistContext';
import { useAuth } from '../auth/AuthContext';

function formatMoney(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
}

function getReviewsMap() {
  const raw = localStorage.getItem('reviews');
  return raw ? JSON.parse(raw) : {};
}

function getReviewsFor(productId) {
  const map = getReviewsMap();
  return map[productId] || [];
}

function addReviewFor(productId, review) {
  const map = getReviewsMap();
  map[productId] = [review, ...(map[productId] || [])];
  localStorage.setItem('reviews', JSON.stringify(map));
}

export default function ProductDetails() {
  const { id } = useParams();

  const { dispatch } = useCart();
  const { wishlist, toggle } = useWishlist();
  const { user, isAuthed } = useAuth();

  const product = useMemo(() => PRODUCTS.find((p) => p.id === id), [id]);

  const [qty, setQty] = useState(1);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [refreshKey, setRefreshKey] = useState(0);

  const saved = wishlist.some((w) => w.id === product?.id);

  const reviews = useMemo(() => {
    // refreshKey forces reread from localStorage after submission
    void refreshKey;
    return product ? getReviewsFor(product.id) : [];
  }, [product, refreshKey]);

  if (!product) {
    return (
      <section className="container" style={{ paddingTop: 20 }}>
        <h1>Product not found</h1>
        <Link to="/products" style={{ textDecoration: 'none' }}>
          ← Back to products
        </Link>
      </section>
    );
  }

  function addToCart() {
    dispatch({ type: 'ADD_ITEM', payload: { ...product, quantity: qty } });
  }

  function submitReview(e) {
    e.preventDefault();
    if (!reviewText.trim()) return;

    const review = {
      author: isAuthed ? user.email : 'Anonymous',
      text: reviewText.trim(),
      rating: Number(reviewRating),
      createdAt: new Date().toISOString(),
    };

    addReviewFor(product.id, review);
    setReviewText('');
    setReviewRating(5);
    setRefreshKey((k) => k + 1);
  }

  return (
    <section className="container" style={{ paddingTop: 20, display: 'grid', gap: 18 }}>
      <Link to="/products" style={{ textDecoration: 'none', opacity: 0.75 }}>
        ← Back to products
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 18 }}>
        {/* Image */}
        <div className="card" style={{ padding: 14 }}>
          <div
            style={{
              borderRadius: 16,
              overflow: 'hidden',
              background: 'rgba(255,255,255,0.03)',
              aspectRatio: '4 / 3',
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>

        {/* Info */}
        <div className="card" style={{ padding: 18, display: 'grid', gap: 12, alignContent: 'start' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <div>
              <h1 style={{ margin: 0, fontSize: 40, letterSpacing: -0.4 }}>{product.title}</h1>
              <div style={{ opacity: 0.7, marginTop: 6 }}>
                {product.category} · ⭐ {product.rating}
              </div>
            </div>

            {/* Wishlist */}
            <button
              type="button"
              onClick={() => toggle(product)}
              className="button"
              style={{
                height: 42,
                minWidth: 42,
                display: 'grid',
                placeItems: 'center',
                fontSize: 18,
                borderRadius: 12,
                background: saved ? 'rgba(124,92,255,0.35)' : 'rgba(255,255,255,0.04)',
                border: saved ? '1px solid rgba(124,92,255,0.7)' : '1px solid rgba(255,255,255,0.08)',
              }}
              aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              {saved ? '♥' : '♡'}
            </button>
          </div>

          <div style={{ fontSize: 22, fontWeight: 950 }}>{formatMoney(product.price)}</div>

          <p style={{ margin: 0, opacity: 0.8, lineHeight: 1.6 }}>
            {product.description ||
              'A premium product built for everyday performance and long-term reliability. Clean design, great value.'}
          </p>

          {/* Quantity + Add */}
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 6 }}>
            <label style={{ display: 'grid', gap: 6 }}>
              <span style={{ fontSize: 12, opacity: 0.7 }}>Quantity</span>
              <input
                className="input"
                type="number"
                min="1"
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
                style={{ width: 110 }}
              />
            </label>

            <button className="button buttonPrimary" type="button" onClick={addToCart} style={{ marginTop: 22 }}>
              Add to cart
            </button>
          </div>

          <div style={{ display: 'grid', gap: 8, marginTop: 8 }}>
            <div className="card" style={{ padding: 12 }}>
              <strong>Free shipping</strong>
              <div style={{ opacity: 0.75 }}>On orders above $49</div>
            </div>
            <div className="card" style={{ padding: 12 }}>
              <strong>Easy returns</strong>
              <div style={{ opacity: 0.75 }}>30-day return policy</div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="card" style={{ padding: 18 }}>
        <h2 style={{ marginTop: 0 }}>Reviews</h2>

        {reviews.length === 0 ? (
          <div style={{ opacity: 0.75 }}>No reviews yet. Be the first to review!</div>
        ) : (
          <div style={{ display: 'grid', gap: 12, marginTop: 10 }}>
            {reviews.map((r, idx) => (
              <div
                key={`${r.createdAt}-${idx}`}
                style={{
                  borderTop: '1px solid rgba(255,255,255,0.06)',
                  paddingTop: 12,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                  <div style={{ fontWeight: 900 }}>{r.author}</div>
                  <div style={{ opacity: 0.75, fontSize: 12 }}>
                    {new Date(r.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div style={{ opacity: 0.85, marginTop: 4 }}>{'★'.repeat(r.rating)}</div>
                <div style={{ marginTop: 8, lineHeight: 1.6 }}>{r.text}</div>
              </div>
            ))}
          </div>
        )}

        <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.06)', margin: '18px 0' }} />

        <h3 style={{ margin: 0 }}>Add a review</h3>
        <div style={{ opacity: 0.75, marginTop: 6, fontSize: 13 }}>
          {isAuthed ? `Posting as ${user.email}` : 'You are not logged in — review will be posted as Anonymous.'}
        </div>

        <form onSubmit={submitReview} style={{ display: 'grid', gap: 10, marginTop: 12, maxWidth: 640 }}>
          <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ fontSize: 12, opacity: 0.7 }}>Rating</span>
            <select className="select" value={reviewRating} onChange={(e) => setReviewRating(e.target.value)}>
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} star{n > 1 ? 's' : ''}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ fontSize: 12, opacity: 0.7 }}>Your review</span>
            <textarea
              className="input"
              rows={4}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Write your experience with the product..."
            />
          </label>

          <button className="button buttonPrimary" type="submit">
            Submit review
          </button>
        </form>
      </div>
    </section>
  );
}