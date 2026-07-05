import React from 'react';
import { NAV_LINK_DEFS } from '@/lib/data';
import { useTranslation } from '@/hooks/useTranslation';

const SOCIAL_LINKS = [
  { label: 'in', name: 'LinkedIn', url: 'https://www.linkedin.com/company/lawgicalgroup' },
  { label: 'ig', name: 'Instagram', url: 'https://www.instagram.com/lawgicalgroup' },
  { label: 'fb', name: 'Facebook', url: 'https://www.facebook.com/people/Lawgical-Group/100083382546812/' },
  { label: 'yt', name: 'YouTube', url: 'https://www.youtube.com/channel/UCELyeZ86QQIbfGTNsCQTwcw' },
];

export default function Footer({ onNav, cursorEnabled, onCursorToggle }) {
  const { t, lang } = useTranslation();
  return (
    <footer className="footer bg-[var(--surface)] text-[var(--text-primary)] relative mt-16" role="contentinfo">
      <div className="absolute top-0 start-0 end-0 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent"></div>
      
      <div className="container pt-24 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-16 mb-20">
          
          {/* Column 1: Brand */}
          <div className="lg:col-span-5 flex flex-col justify-between pe-0 lg:pe-8">
            <div>
              <div className="flex items-center gap-4 mb-8">
                <img src="/images/logos/logo.png" alt="Lawgical Group Logo" className="h-10 w-auto" />
                <span className="font-heading text-2xl font-bold text-[var(--text-primary)] tracking-wide">Lawgical Group</span>
              </div>
              <p className="text-[var(--text-secondary)] text-base leading-relaxed max-w-sm mb-12 text-start">
                {t('footer.brandDesc', 'Strategic legal counsel for businesses across the UAE and GCC region.')}
              </p>
            </div>
            
            <div className="flex flex-col gap-8">
              <div className="social-links flex gap-4" aria-label={t('footer.followUs')}>
                {SOCIAL_LINKS.map(s => (
                  <a 
                    key={s.name} 
                    href={s.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-btn w-12 h-12 rounded-full border border-[var(--color-border)] flex items-center justify-center text-sm font-bold text-[var(--text-secondary)] hover:border-brand-gold hover:text-brand-gold hover:bg-brand-gold/10 hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all duration-300 transform hover:-translate-y-1 relative z-10 cursor-pointer" 
                    aria-label={s.name} 
                  >
                    {s.label}
                  </a>
                ))}
              </div>
              
              {/* Custom Cursor Toggle */}
              <div className="flex items-center gap-4 mt-2">
                <span className="text-[11px] uppercase tracking-widest text-[var(--text-secondary)] font-bold">{t('footer.gavelCursor', 'Gavel Cursor:')}</span>
                <button 
                  onClick={onCursorToggle}
                  className={`text-[11px] font-bold px-4 py-2 rounded transition-all duration-300 border ${cursorEnabled ? 'bg-brand-gold/10 border-brand-gold text-brand-gold' : 'border-[var(--color-border)] text-[var(--text-secondary)] hover:border-brand-gold/50'}`}
                >
                  {cursorEnabled ? t('footer.active', 'ACTIVE') : t('footer.disabled', 'DISABLED')}
                </button>
              </div>
            </div>
          </div>

          {/* Column 2: Quick links */}
          <div className="lg:col-span-3 lg:ps-12">
            <div className="text-[12px] font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-10 text-start">{t('footer.quickLinks')}</div>
            <div className="flex flex-col gap-5 items-start">
              {NAV_LINK_DEFS.map(l => (
                <span
                  key={l.key}
                  className="footer-link text-base font-medium text-[var(--text-secondary)] hover:text-brand-gold hover:translate-x-1 rtl:hover:-translate-x-1 cursor-pointer transition-all duration-300 inline-block w-max text-start"
                  onClick={() => onNav(l.key)}
                  role="button"
                  tabIndex={0}
                >
                  {t(`nav.${l.labelKey}`)}
                </span>
              ))}
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <div className="text-[12px] font-heading font-bold text-brand-gold uppercase tracking-[0.2em] mb-2 text-start">{t('footer.contact')}</div>
            
            <div className="text-base text-[var(--text-secondary)] leading-relaxed text-start">
              <span className="block font-medium text-[var(--text-primary)] mb-2">{t('footer.headquarters', 'Dubai Headquarters')}</span>
              📍 Bay Square 2, Level 8<br />Business Bay, Dubai, UAE<br />
            </div>
            
            <div className="flex flex-col gap-3 text-base text-[var(--text-secondary)] items-start">
              <a href={`tel:${t('footer.phone', '+971 4 555 5555').replace(/\s+/g, '')}`} className="hover:text-brand-gold transition-colors inline-block w-max" dir="ltr">📞 {t('footer.phone')}</a>
              <a href={`mailto:${t('footer.email')}`} className="hover:text-brand-gold transition-colors inline-block w-max">✉ {t('footer.email')}</a>
            </div>

            <div className="mt-6 p-5 rounded-lg bg-[var(--background)] border border-[var(--color-border)]/50">
              <span className="text-[11px] uppercase tracking-[0.15em] text-brand-gold font-bold block mb-3 text-start">{t('footer.businessHours', 'Business Hours')}</span>
              <div className="text-sm text-[var(--text-secondary)] flex justify-between items-center">
                <span className="font-semibold text-[var(--text-primary)]">{t('footer.monFri', 'Mon - Fri')}</span>
                <span className="font-mono bg-[var(--color-accent-muted)] px-3 py-1 rounded text-[11px]">09:00 - 18:00 GST</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--color-border)] pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm text-[var(--text-secondary)] font-medium">
            © {new Date().getFullYear()} Lawgical Group. {t('footer.rights')}.
          </div>
          <div className="flex gap-6 text-sm">
            <span className="text-[var(--text-secondary)] hover:text-brand-gold cursor-pointer transition-colors font-medium">{t('footer.privacy')}</span>
            <span className="text-[var(--text-secondary)] hover:text-brand-gold cursor-pointer transition-colors font-medium">{t('footer.terms')}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
