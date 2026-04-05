import PageHero from '../components/theme/PageHero';
import SectionHeader from '../components/theme/SectionHeader';
import ThemePanel from '../components/theme/ThemePanel';
import { adminStats } from '../data/products';
import { formatDate, formatPrice, getStatusColor } from '../utils/helpers';
import { useProducts } from '../hooks/useProducts';

export default function AdminOrdersPage() {
  const { orders } = useProducts();
  const allOrders = [...orders, ...adminStats.recentOrders];

  return (
    <div>
      <PageHero
        eyebrow="Admin orders"
        title="Orders laid out with clarity and calm"
        description="The table styling follows the same rounded surfaces and earthy accents used everywhere else."
        ctaLabel="Dashboard"
        ctaTo="/admin"
        secondaryLabel="Customers"
        secondaryTo="/admin/customers"
        image="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1600"
        stats={[
          { label: 'Open orders', value: allOrders.length.toLocaleString('en-US') },
          { label: 'Delivered', value: allOrders.filter((order) => order.status === 'delivered').length.toLocaleString('en-US') },
          { label: 'Pending', value: allOrders.filter((order) => order.status === 'pending').length.toLocaleString('en-US') },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Operations"
          title="Recent order activity"
          description="Static and live order data share the same theme so the admin area feels cohesive."
        />

        <ThemePanel className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="border-b border-stone-200 text-sm uppercase tracking-[0.2em] text-gray-500">
                <th className="pb-4 pr-4">Order</th>
                <th className="pb-4 pr-4">Customer</th>
                <th className="pb-4 pr-4">Date</th>
                <th className="pb-4 pr-4">Amount</th>
                <th className="pb-4 pr-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {allOrders.map((order) => (
                <tr key={order.id} className="border-b border-stone-100 last:border-b-0">
                  <td className="py-4 pr-4 font-semibold text-gray-900">{order.id}</td>
                  <td className="py-4 pr-4 text-gray-700">{order.customer}</td>
                  <td className="py-4 pr-4 text-gray-600">{formatDate(order.date)}</td>
                  <td className="py-4 pr-4 text-gray-700">{formatPrice(order.amount)}</td>
                  <td className="py-4 pr-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ThemePanel>
      </section>
    </div>
  );
}
