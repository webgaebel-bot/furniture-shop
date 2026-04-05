import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Filter, Search } from 'lucide-react';
import PageHero from '../components/theme/PageHero';
import ProductCard from '../components/theme/ProductCard';
import SectionHeader from '../components/theme/SectionHeader';
import ThemePanel from '../components/theme/ThemePanel';
import { products as allProducts } from '../data/products';
import { useCart } from '../hooks/useCart';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filters = {
    search: searchParams.get('search') ?? '',
    category: searchParams.get('category') ?? 'all',
    sort: searchParams.get('sort') ?? 'featured',
    sale: searchParams.get('sale') === 'true',
  };

  const categories = ['all', ...new Set(allProducts.map((product) => product.category))];

  const filteredProducts = allProducts.filter((product) => {
    const matchesSearch =
      !filters.search ||
      [product.name, product.description, product.category].some((value) =>
        value.toLowerCase().includes(filters.search.toLowerCase())
      );
    const matchesCategory = filters.category === 'all' || product.category === filters.category;
    const matchesSale = !filters.sale || Boolean(product.originalPrice);
    return matchesSearch && matchesCategory && matchesSale;
  }).sort((a, b) => {
    if (filters.sort === 'price-low') return a.price - b.price;
    if (filters.sort === 'price-high') return b.price - a.price;
    if (filters.sort === 'rating') return b.rating - a.rating;
    if (filters.sort === 'newest') return b.id - a.id;
    return b.featured - a.featured;
  });

  const updateFilters = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value === '' || value === 'all' || value === false) {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
    });
    setSearchParams(next);
  };

  return (
    <div>
      <PageHero
        eyebrow="Catalog"
        title="Every piece, styled for modern living"
        description="Use the filters below to explore sofas, chairs, lighting, and storage built around the same warm furniture theme."
        ctaLabel="Shop by category"
        ctaTo="/categories"
        secondaryLabel="Need help?"
        secondaryTo="/contact"
        image="https://images.unsplash.com/photo-1618220179428-22790b461013?w=1600"
        stats={[
          { label: 'Products', value: allProducts.length.toLocaleString('en-US') },
          { label: 'Featured', value: allProducts.filter((product) => product.featured).length.toLocaleString('en-US') },
          { label: 'On sale', value: allProducts.filter((product) => product.originalPrice).length.toLocaleString('en-US') },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Products"
            title="Filter the collection with ease"
            description="Search by room, sort by price, and jump straight into items that match your space."
          />
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm lg:hidden"
          >
            <Filter className="h-4 w-4" />
            {mobileFiltersOpen ? 'Hide filters' : 'Show filters'}
          </button>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[280px_1fr] xl:grid-cols-[300px_1fr]">
          <ThemePanel className={`${mobileFiltersOpen ? 'block' : 'hidden'} max-h-[65vh] overflow-y-auto p-4 lg:block lg:max-h-[420px] lg:p-4`}>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-900">Search</label>
                <div className="relative mt-1.5">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    value={filters.search}
                    onChange={(event) => updateFilters({ search: event.target.value })}
                    placeholder="Sofas, tables, chairs..."
                    className="input-field !py-2.5 pl-10 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-900">Category</label>
                <select
                  value={filters.category}
                  onChange={(event) => updateFilters({ category: event.target.value })}
                  className="input-field mt-1.5 w-full !py-2.5 text-sm"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All categories' : category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-900">Sort by</label>
                <select
                  value={filters.sort}
                  onChange={(event) => updateFilters({ sort: event.target.value })}
                  className="input-field mt-1.5 w-full !py-2.5 text-sm"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top rated</option>
                  <option value="newest">Newest</option>
                </select>
              </div>

              <label className="flex w-full items-center gap-3 rounded-2xl bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-700">
                <input
                  type="checkbox"
                  checked={filters.sale}
                  onChange={(event) => updateFilters({ sale: event.target.checked })}
                  className="h-4 w-4 rounded border-stone-300 text-primary-600 focus:ring-primary-500"
                />
                Show sale items only
              </label>

              <Link to="/products" className="btn-secondary flex w-full justify-center text-center !py-2">
                Reset filters
              </Link>
            </div>
          </ThemePanel>

          <div>
            <div className="mb-6 flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-gray-600 shadow-sm">
              <span>{filteredProducts.length} products found</span>
              <span className="hidden sm:block">Warm tones, durable materials, timeless shapes</span>
            </div>

            {filteredProducts.length === 0 ? (
              <ThemePanel>
                <p className="text-lg font-semibold text-gray-900">No products matched your filters.</p>
                <p className="mt-2 text-gray-600">Try clearing search or switching category to discover more items.</p>
                <Link to="/products" className="btn-primary mt-6 inline-flex">
                  Browse everything
                </Link>
              </ThemePanel>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
