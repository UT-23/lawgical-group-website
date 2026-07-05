/**
 * @file searchUtils.js
 * Pure utility functions for the Lawgical search engine:
 *   - Query normalisation
 *   - Snippet extraction
 *   - Icon registry
 *   - Result grouping
 *   - Alias resolution
 *
 * All functions are stateless and side-effect-free.
 */

import { RESULT_TYPES, MIN_QUERY_LENGTH } from './searchTypes';
import { ALIASES }                         from './searchAliases';

// ---------------------------------------------------------------------------
// Query normalisation
// ---------------------------------------------------------------------------

/**
 * Normalise a raw user query before passing to Fuse:
 *   1. Trim whitespace
 *   2. Collapse internal whitespace
 *   3. Lowercase
 *   4. Strip leading/trailing punctuation (preserves & + - inside words)
 *
 * @param {string} raw
 * @returns {string}
 */
export function normaliseQuery(raw) {
  if (!raw) return '';
  return raw
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .replace(/^[^a-z0-9؀-ۿ一-鿿]+|[^a-z0-9؀-ۿ一-鿿]+$/g, '');
}

/**
 * Returns true when the query is long enough to trigger a search.
 *
 * @param {string} query - already normalised
 * @returns {boolean}
 */
export function isQueryValid(query) {
  return typeof query === 'string' && query.trim().length >= MIN_QUERY_LENGTH;
}

// ---------------------------------------------------------------------------
// Alias resolution
// ---------------------------------------------------------------------------

/**
 * Look up a user query in the alias map for the given language.
 * If a match is found, return the canonical target string (to be prepended
 * or appended to the Fuse query so both forms are searched).
 *
 * @param {string} query       - normalised query
 * @param {'en'|'ar'|'zh'} lang
 * @returns {string|null}      - canonical alias target, or null
 */
export function resolveAlias(query, lang) {
  const map = ALIASES[lang] || ALIASES.en;
  return map[query] ?? map[query.toLowerCase()] ?? null;
}

// ---------------------------------------------------------------------------
// Synonym expansion
// ---------------------------------------------------------------------------

/**
 * Given a normalised query, expand it with synonym terms from SYNONYM_GROUPS.
 * Returns an array of distinct terms (including the original).
 *
 * The result is used to run multiple targeted Fuse searches and merge.
 * At most 4 extra terms are added to keep search complexity bounded.
 *
 * @param {string}   query
 * @param {string[][]} synonymGroups
 * @returns {string[]}
 */
export function expandWithSynonyms(query, synonymGroups) {
  const extras = new Set();
  for (const group of synonymGroups) {
    const lowerGroup = group.map(t => t.toLowerCase());
    if (lowerGroup.some(t => t === query || query.includes(t) || t.includes(query))) {
      for (const term of lowerGroup) {
        if (term !== query) extras.add(term);
        if (extras.size >= 4) break;
      }
    }
    if (extras.size >= 4) break;
  }
  return [query, ...extras];
}

// ---------------------------------------------------------------------------
// Snippet extraction
// ---------------------------------------------------------------------------

const SNIPPET_MAX_LEN = 120;

/**
 * Extract a context snippet from a content string.
 * Finds the sentence or phrase most relevant to the query and trims to
 * SNIPPET_MAX_LEN characters. Never invents content.
 *
 * @param {string} content  - full text to extract from (bio, description, summary…)
 * @param {string} query    - normalised query (for relevance heuristic)
 * @returns {string}        - trimmed snippet, or first sentence if no match
 */
export function extractSnippet(content, query) {
  if (!content) return '';

  // Split into sentences (handles ., ?, !, Arabic sentence endings)
  const sentences = content
    .replace(/([.?!؟。])\s+/g, '$1|')
    .split('|')
    .map(s => s.trim())
    .filter(Boolean);

  if (!sentences.length) return '';

  // Find sentence with the highest overlap with query tokens
  const tokens = query.toLowerCase().split(/\s+/).filter(t => t.length > 1);
  let bestIdx = 0;
  let bestScore = -1;

  for (let i = 0; i < sentences.length; i++) {
    const lower = sentences[i].toLowerCase();
    const score = tokens.reduce((acc, tok) => acc + (lower.includes(tok) ? 1 : 0), 0);
    if (score > bestScore) {
      bestScore = score;
      bestIdx = i;
    }
  }

  const candidate = sentences[bestIdx];
  return candidate.length > SNIPPET_MAX_LEN
    ? candidate.slice(0, SNIPPET_MAX_LEN).trimEnd() + '…'
    : candidate;
}

// ---------------------------------------------------------------------------
// Icon registry
// ---------------------------------------------------------------------------

/**
 * Returns an icon key for a given result type.
 * The GlobalSearch UI maps these keys to actual SVG components.
 *
 * @param {string} type  - SearchResultType
 * @param {string} [category]  - optional category for sub-typing
 * @returns {string}
 */
export function getIconKey(type, category) {
  switch (type) {
    case RESULT_TYPES.PRACTICE:
      if (!category) return 'practice';
      if (category === 'corporate')   return 'corporate';
      if (category === 'litigation')  return 'litigation';
      if (category === 'real-estate') return 'property';
      if (category === 'finance')     return 'finance';
      if (category === 'ip')          return 'ip';
      return 'practice';
    case RESULT_TYPES.ATTORNEY:   return 'attorney';
    case RESULT_TYPES.INSIGHT:    return 'insight';
    case RESULT_TYPES.CSR:        return 'csr';
    case RESULT_TYPES.CLIENT:     return 'client';
    case RESULT_TYPES.CONTACT:    return 'contact';
    case RESULT_TYPES.NAVIGATION: return 'navigation';
    case RESULT_TYPES.PAGE:
    default:                      return 'page';
  }
}

// ---------------------------------------------------------------------------
// Result grouping
// ---------------------------------------------------------------------------

/**
 * Group a flat results array by `type`.
 * Preserves internal order within each group.
 * Groups are ordered by their first appearance in the array (already ranked).
 *
 * @param {import('./searchTypes').SearchResult[]} results
 * @returns {Map<string, import('./searchTypes').SearchResult[]>}
 */
export function groupResultsByType(results) {
  const map = new Map();
  for (const result of results) {
    const key = result.type;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(result);
  }
  return map;
}

// ---------------------------------------------------------------------------
// Corpus-entry builder helper
// ---------------------------------------------------------------------------

/**
 * Constructs the Fuse-indexed search fields for a corpus entry.
 * All fields are lowercased strings for consistent tokenisation.
 *
 * @param {{
 *   titleSearch:    string,
 *   practiceSearch: string,
 *   attorneySearch: string,
 *   serviceSearch:  string,
 *   sectionSearch:  string,
 *   navSearch:      string,
 *   keywords:       string[],
 *   content:        string,
 *   aliases:        string[],
 * }} fields
 * @returns {Record<string, string>}
 */
export function buildSearchFields({
  titleSearch    = '',
  practiceSearch = '',
  attorneySearch = '',
  serviceSearch  = '',
  sectionSearch  = '',
  navSearch      = '',
  keywords       = [],
  content        = '',
  aliases        = [],
}) {
  return {
    _titleSearch:    [titleSearch].filter(Boolean).join(' ').toLowerCase(),
    _practiceSearch: [practiceSearch].filter(Boolean).join(' ').toLowerCase(),
    _attorneySearch: [attorneySearch].filter(Boolean).join(' ').toLowerCase(),
    _serviceSearch:  [serviceSearch].filter(Boolean).join(' ').toLowerCase(),
    _sectionSearch:  [sectionSearch].filter(Boolean).join(' ').toLowerCase(),
    _navSearch:      [navSearch].filter(Boolean).join(' ').toLowerCase(),
    _keywordSearch:  keywords.join(' ').toLowerCase(),
    _contentSearch:  content.toLowerCase(),
    _aliasSearch:    aliases.join(' ').toLowerCase(),
  };
}

/**
 * Merge multiple arrays of Fuse results, deduplicating by item.id.
 * Earlier (higher-priority) results win on collision.
 *
 * @param {Array<{item: {id: string}, score?: number}>} resultSets
 * @returns {Array<{item: {id: string}, score?: number}>}
 */
export function mergeResults(resultSets) {
  const seen = new Set();
  const merged = [];
  for (const results of resultSets) {
    for (const r of results) {
      if (!seen.has(r.item.id)) {
        seen.add(r.item.id);
        merged.push(r);
      }
    }
  }
  return merged;
}
