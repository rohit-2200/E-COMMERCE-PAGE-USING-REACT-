import { Link } from 'react-router-dom';

function FooterColumn({ title, children }) {
  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <div style={{ fontWeight: 900, fontSize: 14 }}>{title}</div>
      <div style={{ display: 'grid', gap: 6, fontSize: 13, opacity: 0.75 }}>
        {children}
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        marginTop: 40,
        background: 'rgba(0,0,0,0.2)',
      }}
    >
      <div className="container" style={{ padding: '40px 0', display: 'grid', gap: 28 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.5fr 1fr 1fr 1fr',
            gap: 30,
          }}
        >
          {/* Brand */}
          <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ fontWeight: 950, fontSize: 18 }}>
              <span style={{ color: 'var(--brand)' }}>Shop</span>Lite
            </div>
            <div style={{ fontSize: 13, opacity: 0.7, lineHeight: 1.6 }}>
              A modern e-commerce storefront delivering clean UI,
              fast product discovery, and a seamless shopping experience.
            </div>
          </div>

          <FooterColumn title="Shop">
            <Link to="/products">All products</Link>
            <Link to="/products">Trending</Link>
            <Link to="/products">Staff picks</Link>
            <Link to="/cart">Cart</Link>
          </FooterColumn>

          <FooterColumn title="Support">
            <a href="#">Shipping & delivery</a>
            <a href="#">Returns & refunds</a>
            <a href="#">Order tracking</a>
            <a href="#">Contact us</a>
          </FooterColumn>

          <FooterColumn title="Company">
            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
            <a href="#">Privacy policy</a>
            <a href="#">Terms</a>
          </FooterColumn>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: 18,
            fontSize: 12,
            opacity: 0.6,
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <div>© {new Date().getFullYear()} ShopLite. All rights reserved.</div>
          <div>Secure payments · Fast delivery · 30-day returns</div>
        </div>
      </div>
    </footer>
  );
}