import { ArrowUpRight, Package, ShoppingCart, Users } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import PageHero from '../components/theme/PageHero';
import SectionHeader from '../components/theme/SectionHeader';
import ThemePanel from '../components/theme/ThemePanel';
import { adminStats } from '../data/products';
import { formatPrice } from '../utils/helpers';

export default function AdminDashboardPage() {
  return (
    <div>
      <PageHero
        eyebrow="Admin"
        title="Dashboard designed with the same furniture theme"
        description="Admin screens use the same warmth, but stay structured so operational data is easy to read."
        ctaLabel="Manage products"
        ctaTo="/admin/products"
        secondaryLabel="View reports"
        secondaryTo="/admin/reports"
        image="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1600"
        stats={[
          { label: 'Revenue', value: formatPrice(adminStats.totalRevenue) },
          { label: 'Orders', value: adminStats.totalOrders.toLocaleString('en-US') },
          { label: 'Customers', value: adminStats.totalCustomers.toLocaleString('en-US') },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Overview"
          title="Quick view of store health"
          description="These cards and charts stay visually aligned with the public-facing pages."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { icon: ShoppingCart, label: 'Orders', value: adminStats.totalOrders, delta: `+${adminStats.orderGrowth}%` },
            { icon: Users, label: 'Customers', value: adminStats.totalCustomers, delta: `+${adminStats.customerGrowth}%` },
            { icon: Package, label: 'Products', value: adminStats.totalProducts, delta: `+${adminStats.revenueGrowth}%` },
          ].map((item) => (
            <ThemePanel key={item.label}>
              <div className="flex items-center justify-between">
                <item.icon className="h-10 w-10 text-primary-600" />
                <span className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-sm font-semibold text-primary-700">
                  <ArrowUpRight className="h-4 w-4" />
                  {item.delta}
                </span>
              </div>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">{item.label}</p>
              <p className="mt-3 text-3xl font-bold text-gray-900">{item.value.toLocaleString('en-US')}</p>
            </ThemePanel>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <ThemePanel>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">
              Sales trend
            </p>
            <div className="mt-6 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={adminStats.monthlySales}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ece4da" />
                  <XAxis dataKey="month" stroke="#7c6a58" />
                  <YAxis stroke="#7c6a58" />
                  <Tooltip />
                  <Line type="monotone" dataKey="sales" stroke="#b07a42" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </ThemePanel>

          <ThemePanel>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">
              Orders by month
            </p>
            <div className="mt-6 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={adminStats.monthlySales}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ece4da" />
                  <XAxis dataKey="month" stroke="#7c6a58" />
                  <YAxis stroke="#7c6a58" />
                  <Tooltip />
                  <Bar dataKey="orders" fill="#84542c" radius={[12, 12, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ThemePanel>
        </div>
      </section>
    </div>
  );
}
