import { siteData } from '../data/content';

/** Плавающая кнопка «Позвонить» внизу экрана — только на мобильных и планшетах */
export default function MobileCallBar() {
  return (
    <div
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 px-4 pt-3 pointer-events-none"
      style={{
        paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 12px)',
        background: 'linear-gradient(to top, rgba(246,243,236,0.95) 55%, rgba(246,243,236,0))',
      }}
    >
      <a
        href={siteData.phoneLink}
        className="pointer-events-auto flex items-center justify-center gap-2.5 w-full max-w-[480px] mx-auto py-3.5 rounded-full font-bold text-[16px] text-white"
        style={{ background: '#2E9B57', boxShadow: '0 14px 30px -12px rgba(46,155,87,0.85)' }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
        </svg>
        Позвонить · {siteData.phone}
      </a>
    </div>
  );
}
