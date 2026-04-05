import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PageHero({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaTo,
  secondaryLabel,
  secondaryTo,
  image,
  stats = [],
}) {
  return (
    <section className="relative overflow-hidden bg-[#f6efe6]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(176,122,66,0.16),_transparent_38%),radial-gradient(circle_at_bottom_right,_rgba(139,69,19,0.14),_transparent_36%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-24">
        <div className="flex flex-col justify-center">
          {eyebrow && (
            <span className="inline-flex w-fit items-center rounded-full bg-white/85 px-4 py-2 text-sm font-medium text-primary-700 shadow-sm">
              {eyebrow}
            </span>
          )}

          <h1 className="mt-6 max-w-2xl font-serif text-5xl font-bold leading-tight text-gray-900 md:text-6xl">
            {title}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {ctaLabel && ctaTo && (
              <Link to={ctaTo} className="btn-primary inline-flex items-center gap-2">
                {ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            {secondaryLabel && secondaryTo && (
              <Link to={secondaryTo} className="btn-secondary inline-flex items-center gap-2">
                {secondaryLabel}
              </Link>
            )}
          </div>

          {stats.length > 0 && (
            <dl className="mt-12 grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/70 bg-white/75 p-5 backdrop-blur">
                  <dt className="text-sm text-gray-500">{item.label}</dt>
                  <dd className="mt-2 text-2xl font-semibold text-gray-900">{item.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute inset-x-10 inset-y-8 rounded-[2rem] bg-white/30 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-white/75 p-4 shadow-2xl backdrop-blur">
            <img
              src={image}
              alt={title}
              className="h-full max-h-[620px] w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
