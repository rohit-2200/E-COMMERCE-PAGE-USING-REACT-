// src/pages/Orders.jsx
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

function formatMoney(v) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v);
}

export default function Orders() {
  const { orders } = useAuth();

  return (
    <section className="container" style={{ paddingTop: 20 }}>
      <h1>My orders</h1>

      {(!orders || orders.length === 0) ? (
        <div className="card" style={{ padding: 16 }}>You have no orders yet.</div>
      ) : (
        <div style={{ display: 'grid', gap: 12 }}>
          {orders.map((o) => (
            <div className="card" key={o.id} style={{ padding: 14, display: 'flex', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontWeight: 900 }}>{o.id}</div>
                <div style={{ opacity: 0.8 }}>{new Date(o.createdAt).toLocaleString()}</div>
                <div style={{ marginTop: 8 }}>{o.items.length} item(s) — {o.status}</div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 900 }}>{formatMoney(o.total)}</div>
                <div style={{ marginTop: 8 }}>
                  <Link to={`/account/orders/${o.id}`} style={{ textDecoration: 'none' }}>View</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}