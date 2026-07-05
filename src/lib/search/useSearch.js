/**
 * @file useSearch.js
 * React hook — complete search state machine for Lawgical enterprise search.
 *
 * Usage:
 *   const search = useSearch({ lang, onNavigate });
 *
 * Returns a SearchState object (see searchTypes.js).
 *
 * Features:
 *   - Debounced query (DEBOUNCE_MS)
 *   - Lazy Fuse loading (index built on first keystroke, not on mount)
 *   - Alias resolution before Fuse search
 *   - Synonym expansion for broader recall
 *   - Ranked, deduplicated, capped results (MAX_RESULTS)
 *   - Keyboard: Ctrl+K / Cmd+K to open, ESC to close, ↑↓ to navigate, Enter to select
 *   - Scroll-lock on body while open
 *   - No side effects beyond those explicitly enabled by `enabled` option
 */

'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';

import { MIN_QUERY_LENGTH, MAX_RESULTS, DEBOUNCE_MS } from './searchTypes';
import { getSearchIndex }                              from './searchIndex';
import { rankResults }                                 from './searchRanking';
import { normaliseQuery, isQueryValid, resolveAlias, expandWithSynonyms, mergeResults } from './searchUtils';
import { SYNONYM_GROUPS }                              from './searchAliases';

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

/**
 * @param {Object} options
 * @param {'en'|'ar'|'zh'} options.lang         - Active UI language
 * @param {(url: string) => void} options.onNavigate - Navigation callback (e.g. router.push)
 * @param {boolean} [options.enabled=true]       - Mount keyboard listeners only when true
 * @returns {import('./searchTypes').SearchState}
 */
export function useSearch({ lang = 'en', onNavigate, enabled = true }) {
  const [query,         setQuery        ] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [results,       setResults      ] = useState([]);
  const [isOpen,        setIsOpen       ] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isLoading,     setIsLoading    ] = useState(false);

  const debounceTimer = useRef(null);
  const fuseRef       = useRef(null);   // lazy-loaded Fuse instance

  // --------------------------------------------------------------------------
  // Derived state
  // --------------------------------------------------------------------------

  const hasQuery   = isQueryValid(normaliseQuery(debouncedQuery));
  const hasResults = results.length > 0;

  // --------------------------------------------------------------------------
  // Open / close
  // --------------------------------------------------------------------------

  const open = useCallback(() => {
    setIsOpen(true);
    setSelectedIndex(-1);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery('');
    setDebouncedQuery('');
    setResults([]);
    setSelectedIndex(-1);
    setIsLoading(false);
  }, []);

  const toggle = useCallback(() => {
    setIsOpen(prev => {
      if (prev) {
        setQuery('');
        setDebouncedQuery('');
        setResults([]);
        setSelectedIndex(-1);
        setIsLoading(false);
      }
      return !prev;
    });
  }, []);

  // --------------------------------------------------------------------------
  // Body scroll-lock
  // --------------------------------------------------------------------------

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // --------------------------------------------------------------------------
  // Keyboard shortcuts
  // --------------------------------------------------------------------------

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    function handleKeyDown(e) {
      // Open: Ctrl+K or Cmd+K
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        toggle();
        return;
      }

      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(i => Math.min(i + 1, results.length - 1));
        return;
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(i => Math.max(i - 1, -1));
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        if (selectedIndex >= 0 && results[selectedIndex]) {
          const url = results[selectedIndex].url;
          close();
          onNavigate?.(url);
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, isOpen, results, selectedIndex, toggle, close, onNavigate]);

  // --------------------------------------------------------------------------
  // Query debounce
  // --------------------------------------------------------------------------

  const handleSetQuery = useCallback((raw) => {
    setQuery(raw);
    setIsLoading(true);
    clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      setDebouncedQuery(raw);
      setIsLoading(false);
    }, DEBOUNCE_MS);
  }, []);

  useEffect(() => {
    return () => clearTimeout(debounceTimer.current);
  }, []);

  // --------------------------------------------------------------------------
  // Search execution
  // --------------------------------------------------------------------------

  useEffect(() => {
    const q = normaliseQuery(debouncedQuery);

    if (!isQueryValid(q)) {
      setResults([]);
      setSelectedIndex(-1);
      return;
    }

    // Lazy-load Fuse on first search
    if (!fuseRef.current || fuseRef._lang !== lang) {
      fuseRef.current = getSearchIndex(lang);
      fuseRef._lang   = lang;
    }

    const fuse = fuseRef.current;

    // Alias resolution: check if query maps to a canonical title
    const aliasTarget = resolveAlias(q, lang);

    // Synonym expansion: up to 4 extra terms
    const synonymGroups = SYNONYM_GROUPS[lang] || SYNONYM_GROUPS.en;
    const expandedTerms = expandWithSynonyms(q, synonymGroups);

    // Collect all result sets and merge
    const resultSets = [];

    // Primary search on original query
    resultSets.push(fuse.search(q));

    // Alias search (prepend to bias toward canonical match)
    if (aliasTarget) {
      resultSets.unshift(fuse.search(aliasTarget));
    }

    // Synonym expansions (exclude original, already searched)
    for (const term of expandedTerms.slice(1)) {
      resultSets.push(fuse.search(term));
    }

    const merged = mergeResults(resultSets);
    const ranked = rankResults(merged);
    const capped = ranked.slice(0, MAX_RESULTS);

    setResults(capped);
    setSelectedIndex(-1);
  }, [debouncedQuery, lang]);

  // --------------------------------------------------------------------------
  // Keyboard navigation helpers
  // --------------------------------------------------------------------------

  const selectNext = useCallback(() => {
    setSelectedIndex(i => Math.min(i + 1, results.length - 1));
  }, [results.length]);

  const selectPrev = useCallback(() => {
    setSelectedIndex(i => Math.max(i - 1, -1));
  }, []);

  const confirmSelection = useCallback(() => {
    if (selectedIndex >= 0 && results[selectedIndex]) {
      const url = results[selectedIndex].url;
      close();
      onNavigate?.(url);
    }
  }, [selectedIndex, results, close, onNavigate]);

  // --------------------------------------------------------------------------
  // Reset selection when results change
  // --------------------------------------------------------------------------

  useEffect(() => {
    setSelectedIndex(-1);
  }, [results]);

  // --------------------------------------------------------------------------
  // Re-load Fuse when language changes
  // --------------------------------------------------------------------------

  useEffect(() => {
    fuseRef.current = null;
    fuseRef._lang   = null;
    setResults([]);
    setSelectedIndex(-1);
  }, [lang]);

  // --------------------------------------------------------------------------
  // Return SearchState
  // --------------------------------------------------------------------------

  return useMemo(() => ({
    // Query
    query,
    setQuery: handleSetQuery,

    // Results
    results,
    isLoading,
    hasResults,
    hasQuery,

    // Overlay state
    isOpen,
    open,
    close,
    toggle,

    // Keyboard navigation
    selectedIndex,
    selectNext,
    selectPrev,
    confirmSelection,
  }), [
    query, handleSetQuery,
    results, isLoading, hasResults, hasQuery,
    isOpen, open, close, toggle,
    selectedIndex, selectNext, selectPrev, confirmSelection,
  ]);
}
