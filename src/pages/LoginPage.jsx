import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import PageHero from '../components/theme/PageHero';
import ThemePanel from '../components/theme/ThemePanel';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const { user, login, signup, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) {
    return <Navigate to={from} replace />;
  }

  const updateField = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setStatus('');

    const result =
      mode === 'login'
        ? await login(form.email, form.password)
        : await signup(form.name, form.email);

    setLoading(false);

    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setStatus(result.error);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    const result = await loginWithGoogle();
    setLoading(false);
    if (result.success) {
      navigate(from, { replace: true });
    }
  };

  return (
    <div>
      <PageHero
        eyebrow="Account"
        title="Sign in with the same warm, clean brand feel"
        description="The login experience stays visually aligned with the rest of the shop so it does not feel like a separate app."
        ctaLabel="Browse products"
        ctaTo="/products"
        secondaryLabel="Need help?"
        secondaryTo="/contact"
        image="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1600"
        stats={[
          { label: 'Secure', value: 'Local auth' },
          { label: 'Guest', value: 'Quick access' },
          { label: 'Admin', value: 'One-click demo' },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-[1fr_1.1fr]">
          <ThemePanel className="bg-[#201a17] text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary-300">
              Demo credentials
            </p>
            <h2 className="mt-3 text-3xl font-serif font-bold">Admin access</h2>
            <div className="mt-6 space-y-4 text-stone-200">
              <p>Email: <span className="font-semibold text-white">admin@furnitureco.com</span></p>
              <p>Password: <span className="font-semibold text-white">admin123</span></p>
            </div>
            <button type="button" onClick={handleGoogle} disabled={loading} className="btn-secondary mt-8 w-full">
              Continue with Google
            </button>
          </ThemePanel>

          <ThemePanel>
            <div className="flex rounded-full bg-stone-100 p-1">
              {['login', 'signup'].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setMode(option)}
                  className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold ${
                    mode === option ? 'bg-white text-primary-700 shadow-sm' : 'text-gray-500'
                  }`}
                >
                  {option === 'login' ? 'Sign in' : 'Create account'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {mode === 'signup' && (
                <input
                  value={form.name}
                  onChange={updateField('name')}
                  className="input-field"
                  placeholder="Full name"
                />
              )}
              <input
                value={form.email}
                onChange={updateField('email')}
                className="input-field"
                type="email"
                placeholder="Email address"
              />
              <input
                value={form.password}
                onChange={updateField('password')}
                className="input-field"
                type="password"
                placeholder="Password"
              />
              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}
              </button>
              {status && <p className="text-sm font-medium text-red-600">{status}</p>}
            </form>
          </ThemePanel>
        </div>
      </section>
    </div>
  );
}
