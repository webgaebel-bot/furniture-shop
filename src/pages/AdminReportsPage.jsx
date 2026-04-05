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

export default function AdminReportsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Reports"
        title="Insights displayed in the same branded system"
        description="Analytics stay readable, but the page still feels like part of the warm furniture storefront."
        ctaLabel="Dashboard"
        ctaTo="/admin"
        secondaryLabel="Products"
        secondaryTo="/admin/products"
        image="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1600"
        stats={[
          { label: 'Revenue', value: formatPrice(adminStats.totalRevenue) },
          { label: 'Growth', value: `+${adminStats.revenueGrowth}%` },
          { label: 'Low stock', value: adminStats.lowStockProducts.length.toLocaleString('en-US') },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Reporting"
          title="Sales and order movement"
          description="Charts are framed inside the same rounded panels to preserve the branded system."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <ThemePanel>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">
              Revenue trend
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
              Orders trend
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

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {adminStats.lowStockProducts.map((item) => (
            <ThemePanel key={item.id}>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">Low stock</p>
              <h3 className="mt-4 text-2xl font-semibold text-gray-900">{item.name}</h3>
              <p className="mt-2 text-gray-600">Only {item.stock} units left</p>
            </ThemePanel>
          ))}
        </div>
      </section>
    </div>
  );
}
