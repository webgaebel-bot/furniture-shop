import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, Phone, Send, Camera, BriefcaseBusiness } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1f1916] text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-6 flex items-center space-x-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600">
                <span className="font-serif text-xl font-bold text-white">F</span>
              </div>
              <span className="font-serif text-2xl font-bold text-white">Furniture Co.</span>
            </div>
            <p className="mb-6 text-stone-400">
              Premium furniture crafted with care. Transform your living spaces with our curated collection of modern classics.
            </p>
            <div className="flex space-x-4">
              {[Globe, Send, Camera, BriefcaseBusiness].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-800 transition hover:bg-primary-600"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">Quick Links</h3>
            <ul className="space-y-3">
              {[
                ['Home', '/'],
                ['Products', '/products'],
                ['Categories', '/categories'],
                ['About Us', '/about'],
                ['Contact', '/contact'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link to={href} className="transition hover:text-primary-300">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">Categories</h3>
            <ul className="space-y-3">
              {['Sofas', 'Tables', 'Chairs', 'Beds', 'Storage', 'Lighting'].map((cat) => (
                <li key={cat}>
                  <Link to={`/products?category=${encodeURIComponent(cat)}`} className="transition hover:text-primary-300">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="mr-3 mt-1 h-5 w-5 text-primary-300" />
                <span>123 Furniture Street<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-3 h-5 w-5 text-primary-300" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail className="mr-3 h-5 w-5 text-primary-300" />
                <span>hello@furnitureco.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-stone-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-stone-500">
              &copy; {currentYear} Furniture Co. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <a href="#" className="text-stone-500 transition hover:text-primary-300">Privacy Policy</a>
              <a href="#" className="text-stone-500 transition hover:text-primary-300">Terms of Service</a>
              <a href="#" className="text-stone-500 transition hover:text-primary-300">Shipping Info</a>
            </div>
          </div>
          <div className="mt-6 text-center text-sm text-stone-500">
            Design and developed by{' '}
            <a
              href="https://webgaebel.com/"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-primary-300 transition hover:text-primary-200"
            >
              webgaebel.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
