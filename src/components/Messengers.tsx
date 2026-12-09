import { siteData } from '../data/content';

type Size = 'sm' | 'md';

const sizes: Record<Size, string> = {
  sm: 'text-xs px-3 py-1.5 gap-1.5',
  md: 'text-[13px] px-4 py-2 gap-2',
};

const TelegramIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M21.9 4.3 18.7 19.5c-.2 1-.9 1.3-1.7.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13 1.8 11.5c-1-.3-1-1 .2-1.5L20.4 2.9c.9-.3 1.7.2 1.5 1.4z" />
  </svg>
);

const MaxIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.5 2 2 6.2 2 11.5c0 2.3.9 4.5 2.4 6.1-.1 1.3-.6 2.6-1.4 3.4 1.8 0 3.3-.6 4.4-1.4 1.3.5 2.7.8 4.1.8 5.5 0 10-4.2 10-9.5S17.500 2 12 2zm-3 12.5H7.300V8.800h1.600l1.800 2.800 1.800-2.800h1.600v5.700h-1.700v-3.100l-1.700 2.600-1.700-2.600v3.100zm8 0h-1.700V8.800H17v5.700z" />
  </svg>
);

interface MessengersProps {
  size?: Size;
  className?: string;
  /** скрывать подпись на средних экранах (показывать только иконку до xl) */
  iconOnlyBelowXl?: boolean;
}

export default function Messengers({ size = 'sm', className = '', iconOnlyBelowXl = false }: MessengersProps) {
  const base = `inline-flex items-center rounded-full font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 ${sizes[size]}`;
  const label = iconOnlyBelowXl ? 'hidden xl:inline' : '';
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <a
        href={siteData.telegram}
        target="_blank"
        rel="noopener noreferrer"
        className={base}
        style={{ background: '#229ED9', boxShadow: '0 8px 18px -8px rgba(34,158,217,0.8)' }}
        aria-label="Написать в Telegram"
      >
        <TelegramIcon />
        <span className={label}>Telegram</span>
      </a>
      <a
        href={siteData.max}
        target="_blank"
        rel="noopener noreferrer"
        className={base}
        style={{
          background: 'linear-gradient(135deg, #2F8CFF 0%, #7B3FF2 100%)',
          boxShadow: '0 8px 18px -8px rgba(123,63,242,0.8)',
        }}
        aria-label="Написать в MAX"
      >
        <MaxIcon />
        <span className={label}>MAX</span>
      </a>
    </div>
  );
}
