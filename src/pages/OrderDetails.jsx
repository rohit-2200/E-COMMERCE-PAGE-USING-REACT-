// src/pages/OrderDetails.jsx
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

function formatMoney(v) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(v);
}

export default function OrderDetails() {
  const { id } = useParams();
  const { getOrderById } = useAuth();
  const order = getOrderById(id);

  if (!order) {
    return (
      <section className="container" style={{ paddingTop: 20 }}>
        <h1>Order not found</h1>
        <Link to="/account/orders">Back to orders</Link>
      </section>
    );
  }

  return (
    <section className="container" style={{ paddingTop: 20 }}>
      <h1>Order {order.id}</h1>
      <div className="card" style={{ padding: 18 }}>
        <div style={{ marginBottom: 12 }}>
          <strong>Status:</strong> {order.status}
        </div>

        <div style={{ marginBottom: 12 }}>
          <strong>Placed:</strong> {new Date(order.createdAt).toLocaleString()}
        </div>

        <div style={{ marginBottom: 12 }}>
          <strong>Shipping:</strong>
          <div>{order.shipping.name}</div>
          <div>{order.shipping.address}</div>
          <div>{order.shipping.city}</div>
        </div>

        <div style={{ marginTop: 12 }}>
          <strong>Items</strong>
          <div style={{ display: 'grid', gap: 8, marginTop: 8 }}>
            {order.items.map((it) => (
              <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>{it.title} × {it.quantity}</div>
                <div style={{ fontWeight: 800 }}>{formatMoney(it.price * it.quantity)}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', fontWeight: 900 }}>
          <div>Total</div>
          <div>{formatMoney(order.total)}</div>
        </div>
      </div>
    </section>
  );
}