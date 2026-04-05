import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import PageHero from '../components/theme/PageHero';
import SectionHeader from '../components/theme/SectionHeader';
import ThemePanel from '../components/theme/ThemePanel';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/helpers';

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart, getCartTotal } = useCart();

  return (
    <div>
      <PageHero
        eyebrow="Cart"
        title="Your selected pieces, arranged in one calm space"
        description="The cart uses the same warm card language so checkout feels like part of the same shopping experience."
        ctaLabel="Continue shopping"
        ctaTo="/products"
        secondaryLabel="Get inspired"
        secondaryTo="/categories"
        image="https://images.unsplash.com/photo-1494526585095-c41746248156?w=1600"
        stats={[
          { label: 'Items', value: cart.reduce((count, item) => count + item.quantity, 0).toLocaleString('en-US') },
          { label: 'Total', value: formatPrice(getCartTotal()) },
          { label: 'Status', value: cart.length ? 'Ready' : 'Empty' },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Checkout preview"
          title="Review quantities before you place the order"
          description="Cart controls stay simple, clear, and theme-aligned."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-5">
            {cart.length === 0 ? (
              <ThemePanel>
                <div className="flex items-center gap-4">
                  <ShoppingBag className="h-10 w-10 text-primary-600" />
                  <div>
                    <p className="text-lg font-semibold text-gray-900">Your cart is empty</p>
                    <p className="text-gray-600">Start with a sofa, chair, or table that fits the room.</p>
                  </div>
                </div>
                <Link to="/products" className="btn-primary mt-6 inline-flex">
                  Browse collection
                </Link>
              </ThemePanel>
            ) : (
              cart.map((item) => (
                <ThemePanel key={item.id} className="flex flex-col gap-5 md:flex-row md:items-center">
                  <img src={item.images[0]} alt={item.name} className="h-32 w-full rounded-2xl object-cover md:w-40" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">
                      {item.category}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-gray-900">{item.name}</h3>
                    <p className="mt-2 text-gray-600">{formatPrice(item.price)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="rounded-full border border-stone-200 p-2 text-gray-700">
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-8 text-center font-semibold text-gray-900">{item.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)} className="rounded-full border border-stone-200 p-2 text-gray-700">
                      <Plus className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => removeFromCart(item.id)} className="rounded-full border border-red-200 bg-red-50 p-2 text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </ThemePanel>
              ))
            )}
          </div>

          <ThemePanel className="h-fit">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">Summary</p>
            <h3 className="mt-3 text-3xl font-serif font-bold text-gray-900">{formatPrice(getCartTotal())}</h3>
            <div className="mt-6 space-y-3 text-sm text-gray-600">
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Tax</span>
                <span>Included later</span>
              </div>
            </div>
            <button type="button" className="btn-primary mt-8 w-full" disabled={!cart.length}>
              Checkout
            </button>
            <button type="button" onClick={clearCart} className="btn-secondary mt-4 w-full">
              Clear cart
            </button>
          </ThemePanel>
        </div>
      </section>
    </div>
  );
}
