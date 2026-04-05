import { CalendarDays, Mail, ShoppingBag, User } from 'lucide-react';
import PageHero from '../components/theme/PageHero';
import SectionHeader from '../components/theme/SectionHeader';
import ThemePanel from '../components/theme/ThemePanel';
import { useAuth } from '../hooks/useAuth';
import { formatDate, formatPrice } from '../utils/helpers';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <div>
      <PageHero
        eyebrow="Profile"
        title={`Welcome back, ${user?.name || 'Customer'}`}
        description="Your profile page follows the same theme system so account management feels part of the same furniture brand."
        ctaLabel="Shop more"
        ctaTo="/products"
        secondaryLabel="Orders"
        secondaryTo="/cart"
        image="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1600"
        stats={[
          { label: 'Orders', value: String(user?.orders ?? 0) },
          { label: 'Spent', value: formatPrice(user?.totalSpent ?? 0) },
          { label: 'Joined', value: formatDate(user?.joined ?? new Date().toISOString().split('T')[0]) },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Account details"
          title="A clean summary of your account"
          description="The page is intentionally simple and elegant so it matches the rest of the storefront."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {[
            { icon: User, label: 'Name', value: user?.name },
            { icon: Mail, label: 'Email', value: user?.email },
            { icon: CalendarDays, label: 'Joined', value: formatDate(user?.joined ?? new Date().toISOString().split('T')[0]) },
          ].map((item) => (
            <ThemePanel key={item.label}>
              <item.icon className="h-10 w-10 text-primary-600" />
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">
                {item.label}
              </p>
              <p className="mt-3 text-2xl font-semibold text-gray-900">{item.value}</p>
            </ThemePanel>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
          <ThemePanel>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">
              Recent summary
            </p>
            <div className="mt-6 flex items-center gap-4">
              <ShoppingBag className="h-10 w-10 text-primary-600" />
              <div>
                <p className="text-lg font-semibold text-gray-900">
                  {user?.orders ?? 0} orders placed
                </p>
                <p className="text-gray-600">
                  Total spend of {formatPrice(user?.totalSpent ?? 0)} across recent furniture purchases.
                </p>
              </div>
            </div>
          </ThemePanel>

          <ThemePanel className="bg-[#201a17] text-white">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-300">
              Next steps
            </p>
            <p className="mt-4 text-stone-200">
              Continue browsing, add items to cart, and keep the same elegant brand experience across the site.
            </p>
          </ThemePanel>
        </div>
      </section>
    </div>
  );
}
