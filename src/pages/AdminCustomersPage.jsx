import { Mail, ShoppingBag, User } from 'lucide-react';
import PageHero from '../components/theme/PageHero';
import SectionHeader from '../components/theme/SectionHeader';
import ThemePanel from '../components/theme/ThemePanel';
import { users } from '../data/products';
import { formatDate, formatPrice } from '../utils/helpers';

export default function AdminCustomersPage() {
  return (
    <div>
      <PageHero
        eyebrow="Admin customers"
        title="Customer records shown in the same premium visual language"
        description="Even data-heavy pages keep the furniture aesthetic so the app feels like one coherent system."
        ctaLabel="Orders"
        ctaTo="/admin/orders"
        secondaryLabel="Reports"
        secondaryTo="/admin/reports"
        image="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1600"
        stats={[
          { label: 'Customers', value: users.length.toLocaleString('en-US') },
          { label: 'Active', value: users.filter((user) => user.status === 'active').length.toLocaleString('en-US') },
          { label: 'Admins', value: users.filter((user) => user.role === 'admin').length.toLocaleString('en-US') },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Directory"
          title="All users in one calm table"
          description="This layout stays clean on large screens and collapses naturally for smaller ones."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {users.map((user) => (
            <ThemePanel key={user.id}>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-100 text-primary-700">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{user.name}</h3>
                  <p className="text-sm text-gray-500">{user.role}</p>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm text-gray-600">
                <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary-600" />{user.email}</p>
                <p className="flex items-center gap-2"><ShoppingBag className="h-4 w-4 text-primary-600" />{user.orders} orders</p>
                <p>Spent {formatPrice(user.totalSpent)}</p>
                <p>Joined {formatDate(user.joined)}</p>
              </div>
            </ThemePanel>
          ))}
        </div>
      </section>
    </div>
  );
}
