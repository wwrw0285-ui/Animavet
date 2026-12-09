import { servicePages } from '../data/pages';

interface ServicesSectionProps {
  /** slug текущей страницы — её в списке не показываем */
  exclude?: string;
  heading?: string;
  eyebrow?: string;
}

export default function ServicesSection({
  exclude,
  heading = 'Услуги AnimaVet',
  eyebrow = 'Чем мы помогаем',
}: ServicesSectionProps) {
  const items = servicePages.filter((p) => p.slug !== exclude);

  return (
    <section id="services" style={{ padding: '78px 0' }}>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{heading}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((p) => (
            <a
              key={p.slug}
              href={`/${p.slug}/`}
              className="block rounded-[18px] p-6 transition-all duration-200 hover:-translate-y-1"
              style={{ background: 'var(--paper)', border: '1px solid var(--line)' }}
            >
              <h3
                className="text-[19px] mb-2"
                style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, color: 'var(--sage-deep)' }}
              >
                {p.name}
              </h3>
              <p className="text-[14.5px] mb-4" style={{ color: 'var(--ink-soft)' }}>
                {p.cardText}
              </p>
              <span className="text-sm font-bold" style={{ color: 'var(--gold-deep)' }}>
                Подробнее →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
