import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setError('');

    try {
      await login({ email, password });
      navigate('/checkout');
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  }

  return (
    <section className="container" style={{ display: 'grid', gap: 16, maxWidth: 520 }}>
      <h1 style={{ margin: 0, fontSize: 40 }}>Login</h1>

      <div className="card" style={{ padding: 18, display: 'grid', gap: 12 }}>
        <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
          <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ fontSize: 12, opacity: 0.7 }}>Email</span>
            <input
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <label style={{ display: 'grid', gap: 6 }}>
            <span style={{ fontSize: 12, opacity: 0.7 }}>Password</span>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </label>

          {error ? (
            <div className="card" style={{ padding: 12, borderColor: 'rgba(255,0,0,0.25)' }}>
              <span style={{ opacity: 0.9 }}>{error}</span>
            </div>
          ) : null}

          <button className="button buttonPrimary" type="submit">
            Sign in
          </button>

          <div style={{ fontSize: 12, opacity: 0.7 }}>
            Demo login works with any email + password.
          </div>
        </form>
      </div>
    </section>
  );
}