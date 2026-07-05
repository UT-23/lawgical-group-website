/**
 * @file searchIndex.js (shim)
 * Backward-compatibility re-export so existing consumers (GlobalSearch.jsx,
 * any pages importing from '@/lib/searchIndex') continue to work unchanged.
 *
 * The real implementation lives in src/lib/search/searchIndex.js.
 */

export { buildSearchCorpus, getSearchIndex, clearSearchIndex } from './search/searchIndex';
