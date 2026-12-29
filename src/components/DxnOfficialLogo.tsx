import { useLanguage } from '../i18n/LanguageContext';

export function DxnOfficialLogo({ className = 'h-10 w-auto' }: { className?: string }) {
  const { t } = useLanguage();

  return (
    <div className="inline-flex items-center justify-center rounded-xl bg-white/95 px-3 py-1.5 shadow-[0_6px_20px_rgba(0,0,0,0.28)]">
      <img
        src="/products/dxn-logo.webp"
        alt={t.floating.dxnLogoAlt}
        className={`object-contain ${className}`}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
