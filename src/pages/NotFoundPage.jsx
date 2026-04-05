import { Link } from 'react-router-dom';
import PageHero from '../components/theme/PageHero';
import ThemePanel from '../components/theme/ThemePanel';

export default function NotFoundPage() {
  return (
    <div>
      <PageHero
        eyebrow="404"
        title="This page was not found"
        description="The route may be missing, but the theme stays intact and gently guides the user back home."
        ctaLabel="Go home"
        ctaTo="/"
        secondaryLabel="Browse products"
        secondaryTo="/products"
        image="https://images.unsplash.com/photo-1494526585095-c41746248156?w=1600"
        stats={[
          { label: 'Status', value: 'Not found' },
          { label: 'Theme', value: 'Intact' },
          { label: 'Next step', value: 'Home' },
        ]}
      />

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <ThemePanel className="text-center">
          <p className="text-lg font-semibold text-gray-900">Try one of these links</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {['/', '/products', '/categories', '/contact'].map((path) => (
              <Link key={path} to={path} className="btn-secondary">
                {path === '/' ? 'Home' : path.slice(1)}
              </Link>
            ))}
          </div>
        </ThemePanel>
      </section>
    </div>
  );
}
