// src/pages/Wishlist.jsx
import ProductCard from '../components/ProductCard';
import { useWishlist } from '../state/WishlistContext';

export default function Wishlist() {
  const { wishlist } = useWishlist();

  return (
    <section className="container" style={{ paddingTop: 20 }}>
      <h1>Wishlist</h1>
      {wishlist.length === 0 ? (
        <div className="card" style={{ padding: 12 }}>No saved items.</div>
      ) : (
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))' }}>
          {wishlist.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </section>
  );
}