import type { ServicePage } from '../data/pages';
import { siteData } from '../data/content';
import Messengers from '../components/Messengers';
import PricingSection from '../sections/PricingSection';
import ProcessSection from '../sections/ProcessSection';
import ReviewsSection from '../sections/ReviewsSection';
import FAQSection from '../sections/FAQSection';
import ServicesSection from '../sections/ServicesSection';

interface LandingPageProps {
  page: ServicePage;
  onOpenModal: () => void;
}

export default function LandingPage({ page, onOpenModal }: LandingPageProps) {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ padding: '56px 0 48px' }}>
        <span
          className="anima-glow"
          style={{ width: '520px', height: '520px', top: '-220px', right: '-140px' }}
        />
        <div className="container relative z-[1]">
          <nav aria-label="Хлебные крошки" className="text-[13px] mb-6" style={{ color: 'var(--ink-faint)' }}>
            <a href="/" className="hover:underline">Главная</a>
            <span className="mx-2">›</span>
            <span style={{ color: 'var(--ink-soft)' }}>{page.name}</span>
          </nav>

          <span className="eyebrow">{page.eyebrow}</span>
          <h1
            className="mt-4 mb-5 max-w-[860px]"
            style={{
              fontSize: 'clamp(30px, 4.6vw, 46px)',
              lineHeight: 1.1,
              fontFamily: "'Fraunces', serif",
              fontWeight: 600,
              color: 'var(--sage-deep)',
            }}
          >
            {page.h1}
          </h1>
          <p className="text-lg mb-8 max-w-[680px]" style={{ color: 'var(--ink-soft)' }}>
            {page.lead}
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <button
              onClick={onOpenModal}
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full font-bold text-[15px] transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: 'var(--sage)',
                color: '#F8F5EC',
                boxShadow: '0 14px 30px -14px rgba(41,52,42,0.55)',
              }}
            >
              Оставить заявку
            </button>
            <a
              href={siteData.phoneLink}
              className="hidden lg:inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold text-[15px] text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
              style={{ background: '#2E9B57', boxShadow: '0 12px 26px -12px rgba(46,155,87,0.85)' }}
            >
              Позвонить {siteData.phone}
            </a>
            <Messengers size="md" />
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section style={{ padding: '24px 0 70px' }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {page.sections.map((s) => (
              <article
                key={s.heading}
                className="rounded-[18px] p-7 md:p-8"
                style={{
                  background: 'var(--paper)',
                  border: '1px solid var(--line)',
                  gridColumn: page.sections.length % 2 === 1 && s === page.sections[0] ? '1 / -1' : undefined,
                }}
              >
                <h2
                  className="mb-4"
                  style={{
                    fontSize: 'clamp(22px, 2.6vw, 28px)',
                    lineHeight: 1.2,
                    fontFamily: "'Fraunces', serif",
                    fontWeight: 600,
                    color: 'var(--sage-deep)',
                  }}
                >
                  {s.heading}
                </h2>
                {s.paragraphs.map((t, i) => (
                  <p key={i} className="mb-3" style={{ color: 'var(--ink-soft)' }}>
                    {t}
                  </p>
                ))}
                {s.bullets && (
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-[15px]" style={{ color: 'var(--ink)' }}>
                        <span className="dot mt-2" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>

          {page.districts && (
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {page.districts.map((group) => (
                <div
                  key={group.title}
                  className="rounded-[18px] p-7"
                  style={{ background: 'var(--paper)', border: '1px solid var(--line)' }}
                >
                  <h2
                    className="mb-4 text-[22px]"
                    style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, color: 'var(--sage-deep)' }}
                  >
                    {group.title}
                  </h2>
                  <ul className="flex flex-wrap gap-2.5">
                    {group.items.map((d) => (
                      <li
                        key={d}
                        className="text-[13.5px] font-semibold px-3.5 py-1.5 rounded-full"
                        style={{ background: 'var(--sage-tint)', color: 'var(--sage-deep)' }}
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <PricingSection onOpenModal={onOpenModal} />
      {page.slug !== 'vyezd-veterinara' && <ProcessSection />}
      <ReviewsSection />
      <FAQSection items={page.faq} />
      <ServicesSection exclude={page.slug} heading="Другие услуги" eyebrow="Читайте также" />
    </>
  );
}
