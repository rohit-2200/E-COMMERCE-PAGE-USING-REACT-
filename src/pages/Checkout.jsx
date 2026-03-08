// src/pages/Checkout.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../state/CartContext';
import { useAuth } from '../auth/AuthContext';

function formatMoney(v) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v);
}

export default function Checkout() {
  const { items, totalPrice, dispatch } = useCart();
  const { user, addOrder } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.email || '');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  if (items.length === 0) {
    return (
      <section className="container" style={{ paddingTop: 20 }}>
        <h1>Checkout</h1>
        <div className="card" style={{ padding: 16 }}>Your cart is empty.</div>
      </section>
    );
  }

  async function handlePay(e) {
    e.preventDefault();
    setError('');
    if (!name || !address || !city) {
      setError('Please fill shipping details.');
      return;
    }

    setProcessing(true);
    // Mock payment delay
    await new Promise((r) => setTimeout(r, 900));

    // Create order object
    const order = {
      id: `ord_${Date.now()}`,
      createdAt: new Date().toISOString(),
      items,
      total: totalPrice,
      shipping: { name, address, city },
      status: 'processing',
    };

    // Save order to user (AuthContext)
    addOrder(order);

    // Clear cart
    dispatch({ type: 'CLEAR_CART' });

    setProcessing(false);
    navigate(`/account/orders/${order.id}`);
  }

  return (
    <section className="container" style={{ display: 'grid', gap: 16 }}>
      <h1>Checkout</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 18 }}>
        <form className="card" style={{ padding: 18 }} onSubmit={handlePay}>
          <h2 style={{ marginTop: 0 }}>Shipping details</h2>
          <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ fontSize: 12, opacity: 0.75 }}>Full name</span>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
          </label>

          <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ fontSize: 12, opacity: 0.75 }}>Address</span>
            <input className="input" value={address} onChange={(e) => setAddress(e.target.value)} />
          </label>

          <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ fontSize: 12, opacity: 0.75 }}>City</span>
            <input className="input" value={city} onChange={(e) => setCity(e.target.value)} />
          </label>

          <div style={{ marginTop: 12 }}>
            <h3 style={{ margin: 0 }}>Payment (mock)</h3>
            <p style={{ marginTop: 8, opacity: 0.8 }}>We simulate payment here — no real card is required.</p>

            <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
              <input className="input" placeholder="Card number" />
              <input className="input" placeholder="MM/YY" style={{ width: 120 }} />
              <input className="input" placeholder="CVC" style={{ width: 100 }} />
            </div>
          </div>

          {error && <div className="card" style={{ padding: 10, marginTop: 10, borderColor: 'rgba(255,0,0,0.2)' }}>{error}</div>}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
            <div style={{ fontSize: 18, fontWeight: 800 }}>{formatMoney(totalPrice)}</div>
            <button className="button buttonPrimary" type="submit" disabled={processing}>
              {processing ? 'Processing…' : 'Pay now'}
            </button>
          </div>
        </form>

        <aside className="card" style={{ padding: 18 }}>
          <h3 style={{ marginTop: 0 }}>Order summary</h3>

          <div style={{ display: 'grid', gap: 8 }}>
            {items.map((it) => (
              <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ opacity: 0.9 }}>{it.title} × {it.quantity}</div>
                <div style={{ fontWeight: 800 }}>{formatMoney(it.price * it.quantity)}</div>
              </div>
            ))}
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.06)', margin: '16px 0'}} />

          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
            <div>Total</div>
            <div>{formatMoney(totalPrice)}</div>
          </div>
        </aside>
      </div>
    </section>
  );
}