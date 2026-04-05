import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { calculateDiscount, formatPrice } from '../../utils/helpers';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="card group h-full">
      <div className="relative overflow-hidden">
        <Link to={`/products/${product.id}`} className="block">
          <img
            src={product.images[0]}
            alt={product.name}
            className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105 sm:aspect-[5/4]"
          />
        </Link>
        {product.originalPrice && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-primary-700 sm:left-4 sm:top-4 sm:text-sm">
            Save {calculateDiscount(product.originalPrice, product.price)}%
          </span>
        )}
      </div>

      <div className="flex h-full flex-col space-y-4 p-4 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary-600">
              {product.category}
            </p>
            <h3 className="mt-2 text-lg font-semibold leading-snug text-gray-900 sm:text-xl">
              <Link to={`/products/${product.id}`} className="transition hover:text-primary-700">
                {product.name}
              </Link>
            </h3>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-sm text-amber-700">
            <Star className="h-4 w-4 fill-current" />
            {product.rating}
          </div>
        </div>

        <p className="text-sm leading-6 text-gray-600 sm:min-h-20">
          {product.description}
        </p>

        <div className="mt-auto space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-xl font-semibold text-gray-900 sm:text-2xl">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          {onAddToCart && (
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-700 transition hover:border-primary-300 hover:bg-primary-100"
            >
              <ShoppingCart className="h-4 w-4" />
              Add
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
