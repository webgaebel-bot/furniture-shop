import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import PageHero from '../components/theme/PageHero';
import SectionHeader from '../components/theme/SectionHeader';
import ThemePanel from '../components/theme/ThemePanel';
import { useProducts } from '../hooks/useProducts';
import { formatPrice } from '../utils/helpers';

export default function AdminProductsPage() {
  const { products, addProduct, deleteProduct } = useProducts();
  const [form, setForm] = useState({
    name: '',
    price: '',
    originalPrice: '',
    category: 'Sofas',
    material: '',
    color: '',
    stock: '',
    description: '',
    image: '',
  });

  const updateField = (field) => (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    addProduct({
      ...form,
      price: Number(form.price),
      originalPrice: form.originalPrice ? Number(form.originalPrice) : null,
      stock: Number(form.stock),
      images: [form.image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800'],
    });
    setForm({
      name: '',
      price: '',
      originalPrice: '',
      category: 'Sofas',
      material: '',
      color: '',
      stock: '',
      description: '',
      image: '',
    });
  };

  return (
    <div>
      <PageHero
        eyebrow="Admin products"
        title="Manage the catalog with the same polished aesthetic"
        description="Editing product data should still feel like part of the same branded experience, not a separate boring tool."
        ctaLabel="Back to dashboard"
        ctaTo="/admin"
        secondaryLabel="View orders"
        secondaryTo="/admin/orders"
        image="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1600"
        stats={[
          { label: 'Live products', value: products.length.toLocaleString('en-US') },
          { label: 'Featured', value: products.filter((product) => product.featured).length.toLocaleString('en-US') },
          { label: 'Sale items', value: products.filter((product) => product.originalPrice).length.toLocaleString('en-US') },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <ThemePanel>
            <SectionHeader
              eyebrow="Create product"
              title="Add a new piece"
              description="This simple form lets the admin side follow the same design language as the storefront."
            />

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              {[
                ['name', 'Product name'],
                ['price', 'Price'],
                ['originalPrice', 'Original price'],
                ['material', 'Material'],
                ['color', 'Color'],
                ['stock', 'Stock'],
                ['image', 'Image URL'],
              ].map(([field, placeholder]) => (
                <input
                  key={field}
                  value={form[field]}
                  onChange={updateField(field)}
                  className="input-field"
                  placeholder={placeholder}
                  type={field.includes('price') || field === 'stock' ? 'number' : 'text'}
                />
              ))}

              <select value={form.category} onChange={updateField('category')} className="input-field">
                {['Sofas', 'Tables', 'Chairs', 'Beds', 'Storage', 'Lighting', 'Outdoor', 'Bedroom'].map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <textarea
                value={form.description}
                onChange={updateField('description')}
                className="input-field min-h-32"
                placeholder="Description"
              />

              <button type="submit" className="btn-primary w-full">
                Save product
              </button>
            </form>
          </ThemePanel>

          <div className="space-y-5">
            <SectionHeader
              eyebrow="Catalog"
              title="Current inventory"
              description="Cards stay consistent with the public site so the management view still feels on-brand."
            />

            {products.slice(0, 8).map((product) => (
              <ThemePanel key={product.id} className="flex flex-col gap-4 md:flex-row md:items-center">
                <img src={product.images[0]} alt={product.name} className="h-28 w-full rounded-2xl object-cover md:w-32" />
                <div className="flex-1">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">
                    {product.category}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-gray-900">{product.name}</h3>
                  <p className="mt-2 text-sm text-gray-600">{formatPrice(product.price)} • Stock {product.stock}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteProduct(product.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              </ThemePanel>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
