import React, { useState, useEffect, createContext, useContext, useCallback } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import '@/styles/globals.css';

import Nav from '@/components/sections/Nav';
import Footer from '@/components/sections/Footer';
import PageDots from '@/components/ui/PageDots';
import StickyCTA from '@/components/ui/StickyCTA';
import PenCursor from '@/components/ui/PenCursor';
import LoadingScreen from '@/components/ui/LoadingScreen';
import GlobalSearch from '@/components/ui/GlobalSearch';
import { TweaksPanel, TweakSection, TweakRadio, TweakToggle } from '@/components/ui/TweaksPanel';
import { TAGLINES } from '@/lib/data';
import { useTranslation } from '@/hooks/useTranslation';

import enDict from '@/locales/en.json';
import arDict from '@/locales/ar.json';
import zhDict from '@/locales/zh.json';

export const AppContext = createContext();

export function useApp() {
  return useContext(AppContext);
}

const dictionaries = { en: enDict, ar: arDict, zh: zhDict };

export default function App({ Component, pageProps }) {
  const router = useRouter();
  
  const [lang, setLangState] = useState(router.locale || 'en');
  
  const dict = dictionaries[lang] || dictionaries.en;
  
  const [theme, setTheme] = useState('editorial');
  const [tagline, setTagline] = useState('A');
  const [lightMode, setLightMode] = useState(false);
  const [cursorEnabled, setCursorEnabled] = useState(true);
  const [siteLoading, setSiteLoading] = useState(true);
  
  const [transitionProgress, setTransitionProgress] = useState(0);
  const [transitionState, setTransitionState] = useState('idle');
  const [searchOpen, setSearchOpen] = useState(false);

  // Sync lang with router.locale on mount/change
  useEffect(() => {
    if (router.locale && router.locale !== lang) {
      setLangState(router.locale);
    }
  }, [router.locale]);

  // Restore persisted language preference after hydration (avoids SSR mismatch)
  useEffect(() => {
    const savedLang = localStorage.getItem('lawgical_lang');
    if (savedLang && ['en', 'ar', 'zh'].includes(savedLang) && savedLang !== lang) {
      setLangState(savedLang);
      document.cookie = `NEXT_LOCALE=${savedLang}; path=/; max-age=31536000`;
    }
  }, []);

  const setLang = useCallback((newLang) => {
    if (['en', 'ar', 'zh'].includes(newLang)) {
      setLangState(newLang);
      localStorage.setItem('lawgical_lang', newLang);
      document.cookie = `NEXT_LOCALE=${newLang}; path=/; max-age=31536000`;
      router.push(router.pathname, router.asPath, { locale: newLang });
    }
  }, [router]);

  const routeToKey = {
    '/': 'home',
    '/about': 'about',
    '/practice': 'practice',
    '/clients': 'clients',
    '/csr': 'csr',
    '/lla': 'lla',
    '/insights': 'insights',
    '/attorneys': 'attorneys',
    '/careers': 'careers',
    '/contact': 'contact'
  };
  
  const activePage = routeToKey[router.pathname] || 'home';

  const onNav = useCallback((page) => {
    const routeMap = {
      home: '/',
      about: '/about',
      practice: '/practice',
      clients: '/clients',
      csr: '/csr',
      lla: '/lla',
      insights: '/insights',
      attorneys: '/attorneys',
      careers: '/careers',
      contact: '/contact'
    };
    const path = routeMap[page] || '/';
    if (router.pathname !== path) {
      router.push(path, undefined, { locale: lang });
    }
  }, [router, lang]);

  useEffect(() => {
    let progressInterval;
    const handleStart = () => {
      setTransitionState('exiting');
      setTransitionProgress(30);
      let prog = 30;
      progressInterval = setInterval(() => {
        prog = Math.min(prog + 15, 90);
        setTransitionProgress(prog);
      }, 50);
    };

    const handleComplete = () => {
      clearInterval(progressInterval);
      setTransitionProgress(100);
      setTransitionState('entering');
      const timer = setTimeout(() => {
        setTransitionState('idle');
        setTransitionProgress(0);
      }, 350);
      return () => clearTimeout(timer);
    };

    router.events.on('routeChangeStart', handleStart);
    router.events.on('routeChangeComplete', handleComplete);
    router.events.on('routeChangeError', handleComplete);

    return () => {
      router.events.off('routeChangeStart', handleStart);
      router.events.off('routeChangeComplete', handleComplete);
      router.events.off('routeChangeError', handleComplete);
      clearInterval(progressInterval);
    };
  }, [router]);

  useEffect(() => {
    if (theme === 'geometric') {
      document.documentElement.classList.add('theme-geometric');
    } else {
      document.documentElement.classList.remove('theme-geometric');
    }
    
    if (lightMode) {
      document.documentElement.classList.add('light-mode');
    } else {
      document.documentElement.classList.remove('light-mode');
    }

    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang === 'ar' ? 'ar' : (lang === 'zh' ? 'zh' : 'en'));
  }, [theme, lang, lightMode]);

  const resolvedTagline = (TAGLINES[lang] || TAGLINES.en)[tagline] || TAGLINES.en.A;

  return (
    <AppContext.Provider value={{
      lang,
      setLang,
      theme,
      setTheme,
      tagline,
      setTagline,
      lightMode,
      setLightMode,
      cursorEnabled,
      setCursorEnabled,
      onNav,
      resolvedTagline,
      searchOpen,
      setSearchOpen
    }}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#163650" />
        <title>{dict?.seo?.title || 'Lawgical Group | Expert Legal Services'}</title>
        <meta name="description" content={dict?.seo?.description || 'Lawgical Group is a premier corporate law firm...'} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={dict?.seo?.ogSiteName || 'Lawgical Group'} />
        <meta property="og:title" content={dict?.seo?.ogTitle || 'Lawgical Group - Strategic Legal Counsel'} />
        <meta property="og:description" content={dict?.seo?.description || 'Lawgical Group is a premier corporate law firm...'} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={dict?.seo?.ogTitle || 'Lawgical Group - Strategic Legal Counsel'} />
        <meta name="twitter:description" content={dict?.seo?.description || 'Lawgical Group is a premier corporate law firm...'} />
      </Head>

      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {siteLoading && (
          <LoadingScreen
            lang={lang}
            onComplete={() => setSiteLoading(false)}
          />
        )}

        {transitionProgress > 0 && (
          <div 
            className="route-progress-line" 
            style={{ width: `${transitionProgress}%`, opacity: transitionProgress === 100 ? 0 : 1 }}
          />
        )}
        
        <Nav
          activePage={activePage}
          onNav={onNav}
          lang={lang}
          onLangToggle={() => setLang(l => l === 'en' ? 'ar' : 'en')}
          onLangChange={(l) => setLang(l)}
          lightMode={lightMode}
          onLightToggle={() => setLightMode(m => !m)}
        />

        <div className={`page-transition-container ${transitionState}`} style={{ flex: 1 }}>
          <Component {...pageProps} />
        </div>

        <Footer 
          onNav={onNav} 
          lang={lang} 
          cursorEnabled={cursorEnabled} 
          onCursorToggle={() => setCursorEnabled(c => !c)} 
        />
        <PageDots activePage={activePage} onNav={onNav} />
        <StickyCTA onNav={onNav} />
        {cursorEnabled && <PenCursor />}
        <GlobalSearch />

        <TweaksPanel>
          <TweakSection label="Template Variation" />
          <TweakRadio
            label="Style"
            value={theme}
            options={['editorial', 'geometric']}
            onChange={v => setTheme(v)}
          />
          <TweakSection label="Hero Tagline" />
          <TweakRadio
            label="Tagline"
            value={tagline}
            options={['A', 'B', 'C']}
            onChange={v => setTagline(v)}
          />
          <TweakSection label="Accessibility" />
          <TweakToggle
            label="Gavel Cursor"
            value={cursorEnabled}
            onChange={setCursorEnabled}
          />
        </TweaksPanel>
      </div>
    </AppContext.Provider>
  );
}
