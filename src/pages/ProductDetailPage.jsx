import { ArrowLeft, BadgeCheck, Minus, Package, Plus, ShieldCheck, ShoppingCart, Star, Truck } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useMemo, useState } from 'react';
import PageHero from '../components/theme/PageHero';
import SectionHeader from '../components/theme/SectionHeader';
import ThemePanel from '../components/theme/ThemePanel';
import ProductCard from '../components/theme/ProductCard';
import { products } from '../data/products';
import { useCart } from '../hooks/useCart';
import { calculateDiscount, formatPrice } from '../utils/helpers';

export default function ProductDetailPage() {
  const { productId } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const product = useMemo(
    () => products.find((item) => item.id === Number(productId)),
    [productId]
  );

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div>
      <PageHero
        eyebrow="Product detail"
        title={product.name}
        description={product.description}
        ctaLabel="Back to products"
        ctaTo="/products"
        secondaryLabel="View category"
        secondaryTo={`/products?category=${encodeURIComponent(product.category)}`}
        image={product.images[0]}
        stats={[
          { label: 'Price', value: formatPrice(product.price) },
          { label: 'Rating', value: `${product.rating} / 5` },
          { label: 'Stock', value: String(product.stock) },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700">
            <ArrowLeft className="h-4 w-4" />
            Back to catalog
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <ThemePanel className="p-4 sm:p-6">
            <div className="overflow-hidden rounded-[1.5rem] bg-stone-100">
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`overflow-hidden rounded-2xl border-2 transition ${
                    activeImage === index ? 'border-primary-600' : 'border-transparent'
                  }`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="aspect-[4/3] w-full object-cover" />
                </button>
              ))}
            </div>
          </ThemePanel>

          <div className="space-y-6">
            <ThemePanel>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-primary-600">
                {product.category}
              </p>
              <h1 className="mt-3 text-3xl font-serif font-bold text-gray-900 sm:text-4xl">
                {product.name}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-700">
                  <Star className="h-4 w-4 fill-current" />
                  {product.rating}
                </div>
                <div className="flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-sm font-semibold text-primary-700">
                  <ShieldCheck className="h-4 w-4" />
                  Quality checked
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-end gap-4">
                <span className="text-4xl font-bold text-gray-900">{formatPrice(product.price)}</span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="rounded-full bg-primary-100 px-3 py-1 text-sm font-semibold text-primary-700">
                    Save {calculateDiscount(product.originalPrice, product.price)}%
                  </span>
                )}
              </div>

              <p className="mt-6 text-gray-600 leading-7">{product.description}</p>
            </ThemePanel>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { icon: Truck, label: 'Delivery', value: 'White glove' },
                { icon: Package, label: 'Dimensions', value: `${product.dimensions.width} x ${product.dimensions.depth} x ${product.dimensions.height}` },
                { icon: BadgeCheck, label: 'Material', value: product.material },
              ].map((item) => (
                <ThemePanel key={item.label} className="p-4">
                  <item.icon className="h-8 w-8 text-primary-600" />
                  <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary-600">
                    {item.label}
                  </p>
                  <p className="mt-2 text-lg font-semibold text-gray-900">{item.value}</p>
                </ThemePanel>
              ))}
            </div>

            <ThemePanel>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-600">
                    Quantity
                  </p>
                  <div className="mt-3 inline-flex items-center rounded-full border border-stone-200 bg-white p-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                      className="rounded-full p-2 text-gray-700 transition hover:bg-stone-100"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-12 text-center font-semibold text-gray-900">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((value) => value + 1)}
                      className="rounded-full p-2 text-gray-700 transition hover:bg-stone-100"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <button type="button" onClick={handleAddToCart} className="btn-primary inline-flex items-center justify-center gap-2">
                  <ShoppingCart className="h-4 w-4" />
                  Add to cart
                </button>
              </div>
            </ThemePanel>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Related"
            title="More pieces in the same collection"
            description="These recommendations keep the category story going."
          />

          <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} onAddToCart={addToCart} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
