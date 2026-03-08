import { useCart } from '../state/CartContext';
import { Link } from 'react-router-dom';
function formatMoney(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

export default function Cart() {
  const { items, dispatch, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <section className="container" style={{ paddingTop: 20 }}>
        <h1 style={{ fontSize: 40, marginBottom: 10 }}>Cart</h1>
        <div className="card" style={{ padding: 20, opacity: 0.8 }}>
          Your cart is empty.
        </div>
      </section>
    );
  }

  return (
    <section className="container" style={{ display: 'grid', gap: 24 }}>
      <h1 style={{ fontSize: 40, margin: 0 }}>Cart</h1>

      <div className="card" style={{ padding: 20, display: 'grid', gap: 18 }}>
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto auto',
              alignItems: 'center',
              gap: 16,
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              paddingBottom: 16,
            }}
          >
            <div>
              <div style={{ fontWeight: 800 }}>{item.title}</div>
              <div style={{ opacity: 0.7 }}>{formatMoney(item.price)}</div>
            </div>

            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) =>
                dispatch({
                  type: 'UPDATE_QUANTITY',
                  payload: {
                    id: item.id,
                    quantity: Number(e.target.value),
                  },
                })
              }
              className="input"
              style={{ width: 80 }}
            />

            <button
              className="button"
              onClick={() =>
                dispatch({ type: 'REMOVE_ITEM', payload: item.id })
              }
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div
        className="card"
        style={{
          padding: 20,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 800 }}>
          Total: {formatMoney(totalPrice)}
        </div>

        <Link to="/checkout" className="button buttonPrimary" style={{ textDecoration: 'none' }}>
          Proceed to Checkout
        </Link>
      </div>
    </section>
  );
}