import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from '@/hooks/useTranslation';
import { 
  PRACTICE_AREAS, 
  ATTORNEYS, 
  INSIGHTS, 
  NAV_LINK_DEFS
} from '@/lib/data';

function IconSearch() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function IconSun() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  );
}

function IconMoon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

import { useApp } from '@/pages/_app';

export default function Nav({ activePage, onNav, lang, onLangToggle, onLangChange, lightMode, onLightToggle }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  
  const { searchOpen, setSearchOpen } = useApp();
  const { t } = useTranslation();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const closeMobile = () => setMobileOpen(false);
    router.events.on('routeChangeStart', closeMobile);
    return () => router.events.off('routeChangeStart', closeMobile);
  }, [router.events]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  function goTo(key) {
    onNav(key);
    setMobileOpen(false);
  }

  function handleLinkClick(link) {
    goTo(link.key);
  }



  return (
    <>
      <nav
        className={`nav fixed top-0 start-0 end-0 z-[900] transition-all duration-300 ${scrolled ? 'scrolled bg-[var(--background)]/95 shadow-lg border-b border-brand-gold/15' : 'bg-[var(--background)]/85'}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div 
          className="nav-inner flex items-center justify-between px-6 max-w-7xl mx-auto gap-4"
          style={{ height: scrolled ? '60px' : '72px', transition: 'height 0.3s ease-in-out' }}
        >
          {/* Logo */}
          <div
            className="nav-logo-wrap flex items-center gap-3 cursor-pointer"
            onClick={() => goTo('home')}
            role="button"
            aria-label="Lawgical Group — Home"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && goTo('home')}
          >
            <img src="/images/logos/logo.png" alt="Lawgical Group Logo" className="h-10 w-auto" />
            <div className="nav-logo-text text-[var(--text-primary)] font-heading font-bold text-lg hidden sm:block">Lawgical Group</div>
          </div>

          {/* Desktop links */}
          <ul className="nav-links flex items-center gap-1 list-none m-0 p-0" role="list">
            {NAV_LINK_DEFS.map(l => (
              <li key={l.key}>
                <span
                  className={`nav-link text-xs font-semibold uppercase tracking-wider px-3 py-2 rounded hover:bg-[var(--color-accent-muted)] cursor-pointer text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors ${activePage === l.key ? 'active text-brand-gold' : ''}`}
                  onClick={() => handleLinkClick(l)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && handleLinkClick(l)}
                >
                  {t(`nav.${l.labelKey}`)}
                </span>
              </li>
            ))}
          </ul>

          {/* Right-side actions */}
          <div className="nav-right flex items-center gap-2">
            <button 
              className="nav-icon-btn text-[var(--text-secondary)] hover:text-brand-gold p-2 hover:bg-[var(--color-accent-muted)] rounded transition-colors" 
              onClick={() => setSearchOpen(true)}
              aria-label={t('nav.searchCmd')}

              title="Search"
            >
              <IconSearch />
            </button>
            <button
              className="nav-icon-btn text-[var(--text-secondary)] hover:text-brand-gold p-2 hover:bg-[var(--color-accent-muted)] rounded transition-colors"
              onClick={onLightToggle}
              aria-label={lightMode ? 'Switch to dark mode' : 'Switch to light mode'}
              title={lightMode ? 'Dark mode' : 'Light mode'}
            >
              {lightMode ? <IconMoon /> : <IconSun />}
            </button>
            <div className="hidden md:flex items-center gap-1.5 text-[11px] font-bold border border-[var(--color-border)] px-2.5 py-1 rounded" role="group" aria-label="Language selector">
              <span role="button" tabIndex={0} aria-pressed={lang === 'en'} aria-label="English" className={`cursor-pointer transition-colors ${lang === 'en' ? 'text-brand-gold' : 'text-[var(--text-secondary)] hover:text-brand-gold'}`} onClick={() => onLangChange('en')} onKeyDown={e => e.key === 'Enter' && onLangChange('en')}>EN</span>
              <span className="text-[var(--color-border)] opacity-30" aria-hidden="true">|</span>
              <span role="button" tabIndex={0} aria-pressed={lang === 'ar'} aria-label="Arabic" className={`cursor-pointer transition-colors ${lang === 'ar' ? 'text-brand-gold' : 'text-[var(--text-secondary)] hover:text-brand-gold'}`} onClick={() => onLangChange('ar')} onKeyDown={e => e.key === 'Enter' && onLangChange('ar')}>AR</span>
              <span className="text-[var(--color-border)] opacity-30" aria-hidden="true">|</span>
              <span role="button" tabIndex={0} aria-pressed={lang === 'zh'} aria-label="Chinese" className={`cursor-pointer transition-colors ${lang === 'zh' ? 'text-brand-gold' : 'text-[var(--text-secondary)] hover:text-brand-gold'}`} onClick={() => onLangChange('zh')} onKeyDown={e => e.key === 'Enter' && onLangChange('zh')}>中文</span>
            </div>
            <button
              className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy px-5 py-2 font-semibold text-xs rounded uppercase tracking-wider hidden lg:block"
              onClick={() => goTo('contact')}
            >{t('nav.book')}</button>
            <button
              className={`nav-hamburger p-2 bg-transparent border-0 cursor-pointer flex lg:hidden flex-col gap-1.5 z-50 ${mobileOpen ? 'open relative' : ''}`}
              onClick={() => setMobileOpen(o => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <span className={`w-6 h-[1.5px] bg-[var(--text-primary)] block transition-all ${mobileOpen ? 'translate-y-[7.5px] rotate-45' : ''}`}></span>
              <span className={`w-6 h-[1.5px] bg-[var(--text-primary)] block transition-all ${mobileOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-6 h-[1.5px] bg-[var(--text-primary)] block transition-all ${mobileOpen ? '-translate-y-[7.5px] -rotate-45' : ''}`}></span>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div 
          className={`nav-mobile-menu fixed inset-0 top-[60px] lg:hidden bg-[var(--background)]/95 backdrop-blur-md overflow-y-auto transition-all duration-300 z-40 flex flex-col ${mobileOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-4'}`} 
          aria-hidden={!mobileOpen}
        >
          <div className="flex-1 flex flex-col pt-4 pb-12">
            {NAV_LINK_DEFS.map(l => (
              <span
                key={l.key}
                className="nav-mobile-link block py-4 px-6 text-[var(--text-primary)] hover:text-brand-gold cursor-pointer text-sm font-semibold uppercase tracking-wider transition-colors border-b border-[var(--color-border)]"
                onClick={() => goTo(l.key)}
                role="button"
                tabIndex={mobileOpen ? 0 : -1}
              >{t(`nav.${l.labelKey}`)}</span>
            ))}
            <div className="py-8 px-6 flex flex-col gap-6 items-start mt-auto">
              <button className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy px-8 py-3.5 font-semibold text-xs uppercase tracking-wider rounded w-full" onClick={() => goTo('contact')}>{t('nav.book')}</button>
              <div className="flex items-center gap-2 text-xs font-bold border border-[var(--color-border)] px-4 py-2 rounded text-[var(--text-secondary)] w-full justify-center" role="group" aria-label="Language selector">
                <span role="button" tabIndex={mobileOpen ? 0 : -1} aria-pressed={lang === 'en'} aria-label="English" className={`cursor-pointer ${lang === 'en' ? 'text-brand-gold' : ''}`} onClick={() => onLangChange('en')} onKeyDown={e => e.key === 'Enter' && onLangChange('en')}>EN</span>
                <span className="opacity-30" aria-hidden="true">|</span>
                <span role="button" tabIndex={mobileOpen ? 0 : -1} aria-pressed={lang === 'ar'} aria-label="Arabic" className={`cursor-pointer ${lang === 'ar' ? 'text-brand-gold' : ''}`} onClick={() => onLangChange('ar')} onKeyDown={e => e.key === 'Enter' && onLangChange('ar')}>AR</span>
                <span className="opacity-30" aria-hidden="true">|</span>
                <span role="button" tabIndex={mobileOpen ? 0 : -1} aria-pressed={lang === 'zh'} aria-label="Chinese" className={`cursor-pointer ${lang === 'zh' ? 'text-brand-gold' : ''}`} onClick={() => onLangChange('zh')} onKeyDown={e => e.key === 'Enter' && onLangChange('zh')}>中文</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

    </>
  );
}
