import { Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import PageHero from '../components/theme/PageHero';
import SectionHeader from '../components/theme/SectionHeader';
import ThemePanel from '../components/theme/ThemePanel';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="Need help choosing the right piece?"
        description="We kept this page aligned with the same theme so the brand feels continuous from discovery to support."
        ctaLabel="Browse products"
        ctaTo="/products"
        secondaryLabel="Shipping info"
        secondaryTo="/shipping"
        image="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1600"
        stats={[
          { label: 'Response', value: 'Within 24h' },
          { label: 'Phone', value: 'Support team' },
          { label: 'Visit', value: 'Showroom by appt.' },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Reach out"
          title="Send us a message or use the details below"
          description="Whether the user is on home, products, or admin pages, the same visual tone keeps support feeling connected."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="grid gap-6">
            {[
              { icon: MapPin, title: 'Showroom', body: '123 Furniture Street, New York, NY 10001' },
              { icon: Phone, title: 'Phone', body: '+1 (555) 123-4567' },
              { icon: Mail, title: 'Email', body: 'hello@furnitureco.com' },
            ].map((item) => (
              <ThemePanel key={item.title}>
                <item.icon className="h-10 w-10 text-primary-600" />
                <h3 className="mt-6 text-2xl font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-3 text-gray-600">{item.body}</p>
              </ThemePanel>
            ))}
          </div>

          <ThemePanel>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <input className="input-field" placeholder="Your name" />
                <input className="input-field" placeholder="Email address" type="email" />
              </div>
              <input className="input-field" placeholder="Subject" />
              <textarea className="input-field min-h-40" placeholder="Tell us what you are looking for..." />
              <button type="submit" className="btn-primary">
                Send message
              </button>
              {sent && (
                <p className="text-sm font-medium text-primary-700">
                  Thanks! Your message has been captured and our team will reach out soon.
                </p>
              )}
            </form>
          </ThemePanel>
        </div>
      </section>
    </div>
  );
}
