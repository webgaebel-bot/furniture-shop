import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Search, LogOut, LayoutDashboard, Package } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import { useCart } from '../../../hooks/useCart';
import { cn } from '../../../utils/helpers';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const { getCartCount } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const cartCount = getCartCount();

  const isAdmin = user?.role === 'admin';

  const navLinks = isAdmin
    ? [
        { name: 'Dashboard', href: '/admin' },
        { name: 'Products', href: '/admin/products' },
        { name: 'Orders', href: '/admin/orders' },
        { name: 'Customers', href: '/admin/customers' },
        { name: 'Reports', href: '/admin/reports' },
      ]
    : [
        { name: 'Home', href: '/' },
        { name: 'Products', href: '/products' },
        { name: 'Categories', href: '/categories' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
      ];

  const handleSearch = (event) => {
    event.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link to="/" className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600">
              <span className="font-serif text-xl font-bold text-white">F</span>
            </div>
            <span className="hidden font-serif text-2xl font-bold text-gray-900 sm:block">
              Furniture Co.
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary-600',
                  location.pathname === link.href ? 'text-primary-700' : 'text-gray-700'
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            <form onSubmit={handleSearch} className="hidden lg:flex items-center">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search furniture..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  className="w-48 xl:w-64 rounded-full border border-stone-200 bg-stone-50 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-primary-400 focus:bg-white"
                />
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              </div>
            </form>

            {!isAdmin && (
              <Link to="/cart" className="relative rounded-full p-2 text-gray-700 transition hover:bg-primary-50 hover:text-primary-700">
                <ShoppingCart className="h-6 w-6" />
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-xs font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center rounded-full p-2 hover:bg-stone-100"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100">
                    <User className="h-4 w-4 text-primary-700" />
                  </div>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-3 w-56 rounded-2xl border border-stone-200 bg-white p-2 shadow-lg">
                    <div className="border-b border-stone-100 px-4 py-3">
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </div>
                    {isAdmin ? (
                      <>
                        <Link
                          to="/admin"
                          className="flex items-center rounded-xl px-4 py-2 text-gray-700 hover:bg-stone-50"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <LayoutDashboard className="mr-3 h-4 w-4" />
                          Dashboard
                        </Link>
                        <Link
                          to="/admin/products"
                          className="flex items-center rounded-xl px-4 py-2 text-gray-700 hover:bg-stone-50"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <Package className="mr-3 h-4 w-4" />
                          Manage Products
                        </Link>
                      </>
                    ) : (
                      <Link
                        to="/profile"
                        className="flex items-center rounded-xl px-4 py-2 text-gray-700 hover:bg-stone-50"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <User className="mr-3 h-4 w-4" />
                        My Profile
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center rounded-xl px-4 py-2 text-left text-gray-700 hover:bg-stone-50"
                    >
                      <LogOut className="mr-3 h-4 w-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn-primary !py-2 !px-4 text-sm">
                Sign In
              </Link>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-full p-2 text-gray-700 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-stone-200 bg-white md:hidden">
          <div className="space-y-3 px-4 py-4">
            <form onSubmit={handleSearch} className="flex items-center">
              <input
                type="text"
                placeholder="Search furniture..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="flex-1 rounded-lg border border-stone-200 px-4 py-2 outline-none focus:border-primary-400"
              />
            </form>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="block rounded-xl px-3 py-2 text-gray-700 hover:bg-stone-50 hover:text-primary-700"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
