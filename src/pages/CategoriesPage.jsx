import { Link } from 'react-router-dom';
import { categories, products } from '../data/products';
import PageHero from '../components/theme/PageHero';
import SectionHeader from '../components/theme/SectionHeader';
import ThemePanel from '../components/theme/ThemePanel';

export default function CategoriesPage() {
  const rooms = [
    {
      title: 'Living room',
      copy: 'Statement sofas, low coffee tables, and sculptural lighting with cozy finishes.',
    },
    {
      title: 'Bedroom',
      copy: 'Calm textures, warm woods, and layered storage for a restful atmosphere.',
    },
    {
      title: 'Dining space',
      copy: 'Clean silhouettes and durable surfaces built for everyday gatherings.',
    },
  ];

  return (
    <div>
      <PageHero
        eyebrow="Collections"
        title="Categories arranged around real homes"
        description="Each collection is organized to feel practical, warm, and easy to browse, not like a generic catalog."
        ctaLabel="Shop products"
        ctaTo="/products"
        secondaryLabel="Talk to us"
        secondaryTo="/contact"
        image="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1600"
        stats={[
          { label: 'Category groups', value: categories.length.toLocaleString('en-US') },
          { label: 'Catalog items', value: products.length.toLocaleString('en-US') },
          { label: 'Room ideas', value: rooms.length.toLocaleString('en-US') },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Browse by type"
          title="Quickly jump into the collection that fits your space"
          description="These category tiles keep the same material language as the rest of the site."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => {
            const count = products.filter((product) => product.category === category.name).length;

            return (
              <ThemePanel key={category.id} className="transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-100 text-lg font-semibold text-primary-700">
                  {category.name.slice(0, 1)}
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-gray-900">{category.name}</h3>
                <p className="mt-2 text-gray-600">{count} curated pieces</p>
                <Link to={`/products?category=${encodeURIComponent(category.name)}`} className="mt-6 inline-flex text-sm font-semibold text-primary-700">
                  Explore collection
                </Link>
              </ThemePanel>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Room stories"
            title="Built around the way people actually live"
            description="A good theme should feel lived-in. These room narratives help the homepage and category pages stay emotionally connected."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {rooms.map((room) => (
              <ThemePanel key={room.title}>
                <h3 className="text-2xl font-semibold text-gray-900">{room.title}</h3>
                <p className="mt-3 leading-7 text-gray-600">{room.copy}</p>
                <Link to="/products" className="btn-secondary mt-6 inline-flex">
                  Shop this look
                </Link>
              </ThemePanel>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
