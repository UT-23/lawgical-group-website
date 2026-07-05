import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/router';
import { useApp } from '@/pages/_app';
import { useTranslation } from '@/hooks/useTranslation';
import { getSearchIndex } from '@/lib/searchIndex';

function IconSearch() { return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>; }
function IconPage() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>; }
function IconPerson() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>; }
function IconBriefcase() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>; }
function IconBook() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>; }
function IconHistory() { return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>; }
function IconEnter() { return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 10 4 15 9 20"></polyline><path d="M20 4v7a4 4 0 0 1-4 4H4"></path></svg>; }
function IconX() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>; }

const PLACEHOLDERS = {
  en: ['Search Practice Areas...', 'Search Attorneys...', 'Search Insights...', 'Search Services...', 'Search Locations...'],
  ar: ['ابحث عن مجالات التخصص...', 'ابحث عن المحامين...', 'ابحث عن الرؤى...', 'ابحث عن الخدمات...', 'ابحث عن المواقع...'],
  zh: ['搜索业务领域...', '搜索律师...', '搜索洞察...', '搜索服务...', '搜索位置...']
};

function HighlightedText({ text, highlight }) {
  if (!highlight.trim()) return <span>{text}</span>;
  const regex = new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) => 
        part.toLowerCase() === highlight.toLowerCase() ? <mark key={i} className="bg-brand-gold/30 text-brand-gold font-bold px-0.5 rounded bg-transparent">{part}</mark> : <span key={i}>{part}</span>
      )}
    </span>
  );
}

export default function GlobalSearch() {
  const { searchOpen, setSearchOpen } = useApp();
  const { t, lang } = useTranslation();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);

  const inputRef = useRef(null);
  const listRef = useRef(null);
  const modalRef = useRef(null);
  // Holds a sectionId to scroll to after the next route change completes
  const pendingScroll = useRef(null);

  // Load recent searches
  useEffect(() => {
    try {
      const stored = localStorage.getItem('lawgical_recent_searches');
      if (stored) setRecentSearches(JSON.parse(stored));
    } catch (e) {}
  }, []);

  const saveRecentSearch = (item) => {
    let updated = [item, ...recentSearches.filter(s => s.id !== item.id)].slice(0, 5);
    setRecentSearches(updated);
    try { localStorage.setItem('lawgical_recent_searches', JSON.stringify(updated)); } catch (e) {}
  };

  const removeRecentSearch = (e, id) => {
    e.stopPropagation();
    let updated = recentSearches.filter(s => s.id !== id);
    setRecentSearches(updated);
    try { localStorage.setItem('lawgical_recent_searches', JSON.stringify(updated)); } catch (e) {}
  };

  // Animated placeholder
  useEffect(() => {
    if (!searchOpen) return;
    const interval = setInterval(() => {
      setPlaceholderIdx(prev => (prev + 1) % (PLACEHOLDERS[lang] || PLACEHOLDERS.en).length);
    }, 3000);
    return () => clearInterval(interval);
  }, [searchOpen, lang]);

  // Debounce search
  useEffect(() => {
    if (!searchOpen) return;
    if (query.trim().length <= 1) {
      setResults([]);
      setIsLoading(false);
      setSelectedIndex(0);
      return;
    }
    
    setIsLoading(true);
    const timer = setTimeout(() => {
      const index = getSearchIndex(lang);
      const rawResults = index.search(query.trim());
      setResults(rawResults.slice(0, 8)); // Top 8 results
      setIsLoading(false);
      setSelectedIndex(0);
    }, 250);

    return () => clearTimeout(timer);
  }, [query, lang, searchOpen]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
      setQuery('');
      setSelectedIndex(0);
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [searchOpen]);

  // Global shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen, setSearchOpen]);

  // Focus trap & keyboard nav
  const handleKeyDown = (e) => {
    const activeList = query.trim().length > 1 ? results : recentSearches;
    
    if (e.key === 'Tab') {
      e.preventDefault(); // Simple focus trap: keep focus on input in search modal
      inputRef.current?.focus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (activeList.length > 0) {
        setSelectedIndex(prev => (prev + 1) % activeList.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (activeList.length > 0) {
        setSelectedIndex(prev => (prev - 1 + activeList.length) % activeList.length);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeList.length > 0) {
        const selected = query.trim().length > 1 ? activeList[selectedIndex]?.item : activeList[selectedIndex];
        if (selected) handleSelect(selected);
      }
    }
  };

  // Scroll active item into view
  useEffect(() => {
    if (listRef.current && listRef.current.children[selectedIndex]) {
      const el = listRef.current.children[selectedIndex];
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [selectedIndex, results, recentSearches]);

  // After a route change triggered by search, scroll to the target section
  useEffect(() => {
    const scrollToTarget = () => {
      const id = pendingScroll.current;
      if (!id) return;
      pendingScroll.current = null;
      // Give the page one frame to paint its elements, then scroll
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    };
    router.events.on('routeChangeComplete', scrollToTarget);
    return () => router.events.off('routeChangeComplete', scrollToTarget);
  }, [router.events]);

  const handleSelect = (item) => {
    saveRecentSearch(item);

    // Close modal immediately so the page transition feels snappy
    setSearchOpen(false);
    setQuery('');
    setResults([]);
    setSelectedIndex(0);

    const url  = item.url;
    const secId = item.sectionId;

    if (!url) return;

    const alreadyOnPage = router.pathname === url;

    if (alreadyOnPage) {
      if (secId) {
        setTimeout(() => {
          const el = document.getElementById(secId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
      }
    } else {
      if (secId) pendingScroll.current = secId;
      router.push(url);
    }
  };

  if (!searchOpen) return null;

  const currentPlaceholders = PLACEHOLDERS[lang] || PLACEHOLDERS.en;
  const isSearchEmpty = query.trim().length <= 1;
  const activeList = isSearchEmpty ? recentSearches : results;

  return (
    <div 
      className="fixed inset-0 z-[999999] flex items-start justify-center pt-4 md:pt-[12vh] px-4 animate-fade-in" 
      style={{ animation: 'fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1)' }}
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="absolute inset-0 bg-brand-dark/80 backdrop-blur-xl transition-opacity"
        onClick={() => setSearchOpen(false)}
      />
      <div 
        ref={modalRef}
        className="relative w-full max-w-2xl bg-brand-charcoal/95 backdrop-blur-2xl border border-[var(--color-border)] rounded-2xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col transform transition-all animate-scale-in"
        style={{ animation: 'scaleIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)' }}
      >
        {/* Search Header */}
        <div className="flex items-center px-5 py-4 border-b border-[var(--color-border-light)] relative">
          <span className="text-brand-gold mr-3">
            <IconSearch />
          </span>
          <div className="relative flex-1">
            <input
              ref={inputRef}
              className="w-full bg-transparent text-xl text-[var(--text-primary)] outline-none border-0 focus:ring-0 peer relative z-10"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Search"
            />
            {/* Animated Placeholder */}
            {query.length === 0 && (
              <div className="absolute inset-0 flex items-center text-xl text-[var(--text-secondary)]/40 pointer-events-none overflow-hidden">
                <span key={placeholderIdx} className="animate-slide-up">
                  {currentPlaceholders[placeholderIdx]}
                </span>
              </div>
            )}
          </div>
          
          {query && (
            <button 
              className="p-1 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--color-glass)] transition-colors ms-2"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <IconX />
            </button>
          )}

          <div className="ms-3 hidden sm:flex items-center gap-1">
            <kbd className="text-[10px] uppercase font-bold px-2 py-1 rounded bg-[var(--color-glass)] border border-[var(--color-border-light)] text-[var(--text-secondary)] shadow-sm">ESC</kbd>
          </div>
        </div>

        {/* Results Body */}
        <div className="flex-1 max-h-[65vh] overflow-y-auto overflow-x-hidden p-2 custom-scrollbar relative">
          {/* Loading Skeleton */}
          {isLoading && (
            <div className="p-3 space-y-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex gap-4 p-3 animate-pulse">
                  <div className="w-5 h-5 rounded bg-[var(--color-border)]"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-[var(--color-border)] rounded w-1/3"></div>
                    <div className="h-3 bg-[var(--color-border)] rounded w-2/3"></div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* No Results Empty State */}
          {!isLoading && !isSearchEmpty && results.length === 0 && (
            <div className="px-6 py-16 flex flex-col items-center justify-center text-center animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-[var(--color-glass)] border border-[var(--color-border)] flex items-center justify-center text-brand-gold/50 mb-4">
                <IconSearch />
              </div>
              <p className="text-[var(--text-primary)] text-lg font-medium mb-2">No results found</p>
              <p className="text-[var(--text-secondary)] text-sm mb-6 max-w-[250px]">
                We couldn't find anything matching "<span className="text-brand-gold font-bold">{query}</span>".
              </p>
              <div className="flex gap-2">
                <button onClick={() => {setQuery(''); setSelectedIndex(0);}} className="text-xs px-4 py-2 rounded-full bg-[var(--color-glass)] border border-[var(--color-border)] text-[var(--text-secondary)] hover:text-brand-gold transition-colors">Clear Search</button>
              </div>
            </div>
          )}

          {/* Recent Searches */}
          {!isLoading && isSearchEmpty && recentSearches.length > 0 && (
            <div className="py-2 animate-fade-in">
              <div className="px-4 py-2 text-[10px] uppercase tracking-wider font-bold text-[var(--text-secondary)]/50">Recent Searches</div>
              <div ref={listRef} className="flex flex-col gap-1 px-2">
                {recentSearches.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <div
                      key={'recent-'+item.id}
                      className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 ${isSelected ? 'bg-brand-gold/10 text-brand-gold' : 'hover:bg-[var(--color-glass)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                    >
                      <span className="opacity-50 group-hover:opacity-100 transition-opacity"><IconHistory /></span>
                      <span className="flex-1 text-sm font-medium">{item.title}</span>
                      <span className="text-[10px] text-[var(--text-secondary)]/40 capitalize">{item.type}</span>
                      <button onClick={(e) => removeRecentSearch(e, item.id)} className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-all rounded"><IconX /></button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Search Results */}
          {!isLoading && !isSearchEmpty && results.length > 0 && (
            <div className="py-2 animate-fade-in">
              <div className="px-4 py-2 text-[10px] uppercase tracking-wider font-bold text-[var(--text-secondary)]/50">Results</div>
              <div ref={listRef} className="flex flex-col gap-1 px-2">
                {results.map((result, idx) => {
                  const item = result.item;
                  const isSelected = idx === selectedIndex;
                  let Icon = IconPage;
                  if (item.type === 'attorney') Icon = IconPerson;
                  else if (item.type === 'practice') Icon = IconBriefcase;
                  else if (item.type === 'insight') Icon = IconBook;

                  return (
                    <div
                      key={item.id}
                      className={`group flex items-center gap-4 px-3 py-3 rounded-xl cursor-pointer transition-all duration-200 ${isSelected ? 'bg-brand-gold/10 shadow-[inset_2px_0_0_var(--brand-gold)]' : 'hover:bg-[var(--color-glass)] shadow-[inset_0_0_0_transparent]'}`}
                      onClick={() => handleSelect(item)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                    >
                      <div className={`p-2 rounded-lg transition-colors ${isSelected ? 'bg-brand-gold/20 text-brand-gold' : 'bg-[var(--color-glass)] text-[var(--text-secondary)] group-hover:text-brand-gold'}`}>
                        <Icon />
                      </div>
                      
                      <div className="flex-1 flex flex-col min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-semibold truncate ${isSelected ? 'text-brand-gold' : 'text-[var(--text-primary)]'}`}>
                            <HighlightedText text={item.title} highlight={query} />
                          </span>
                          <span className="px-1.5 py-0.5 rounded-md bg-[var(--color-glass)] border border-[var(--color-border-light)] text-[9px] uppercase tracking-wider text-[var(--text-secondary)] whitespace-nowrap">
                            {item.type}
                          </span>
                        </div>
                        
                        {(item.snippet || item.content) && (
                          <div className={`text-xs mt-1 truncate transition-colors ${isSelected ? 'text-[var(--text-secondary)]' : 'text-[var(--text-secondary)]/70'}`}>
                            <HighlightedText text={item.snippet || item.content} highlight={query} />
                          </div>
                        )}
                      </div>

                      <div className={`transition-all duration-300 ${isSelected ? 'opacity-100 translate-x-0 text-brand-gold' : 'opacity-0 -translate-x-2 text-[var(--text-secondary)]'}`}>
                        <IconEnter />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Search Footer */}
        <div className="px-5 py-3 bg-[var(--color-bg-surface)] border-t border-[var(--color-border-light)] flex items-center justify-between text-[11px] text-[var(--text-secondary)]/70 select-none hidden sm:flex">
          <div className="flex gap-6">
            <span className="flex items-center gap-1.5">
              <span className="flex gap-0.5">
                <kbd className="flex items-center justify-center w-5 h-5 rounded bg-[var(--color-glass)] border border-[var(--color-border-light)] shadow-sm">↑</kbd>
                <kbd className="flex items-center justify-center w-5 h-5 rounded bg-[var(--color-glass)] border border-[var(--color-border-light)] shadow-sm">↓</kbd>
              </span>
              Navigate
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="flex items-center justify-center px-1.5 h-5 rounded bg-[var(--color-glass)] border border-[var(--color-border-light)] shadow-sm font-sans">↵</kbd>
              Open
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="flex items-center justify-center px-1.5 h-5 rounded bg-[var(--color-glass)] border border-[var(--color-border-light)] shadow-sm font-sans">esc</kbd>
              Close
            </span>
          </div>
          <div className="font-medium text-[var(--text-secondary)]/40 flex items-center gap-1.5">
            <IconSearch /> Lawgical Search
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95) translateY(-10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          0% { opacity: 0; transform: translateY(10px); }
          10% { opacity: 1; transform: translateY(0); }
          90% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-10px); }
        }
        .animate-slide-up {
          animation: slide-up 3s ease-in-out infinite;
        }
        .animate-scale-in {
          animation: scaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-fade-in {
          animation: fadeIn 0.2s ease-out forwards;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: var(--color-border);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: var(--color-accent-muted);
        }
      `}} />
    </div>
  );
}
