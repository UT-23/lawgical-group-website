/**
 * @file searchTypes.js
 * JSDoc type definitions for the Lawgical enterprise search engine.
 * Every consumer of the search API should reference these shapes.
 */

/**
 * The supported UI languages.
 * @typedef {'en' | 'ar' | 'zh'} SupportedLang
 */

/**
 * Semantic category of a search result.
 * @typedef {'practice' | 'attorney' | 'insight' | 'page' | 'csr' | 'client' | 'contact' | 'navigation'} SearchResultType
 */

/**
 * A single normalised search result item — the shape returned by useSearch.
 *
 * @typedef {Object} SearchResult
 * @property {string}           id           - Unique, stable identifier (e.g. "practice_1", "attorney_3")
 * @property {string}           title        - Primary human-readable label; ready to render
 * @property {SearchResultType} type         - Semantic category; drives icon, grouping, and routing
 * @property {string}           page         - Human-readable page name ("Expertise", "Attorneys", …)
 * @property {string}           url          - Next.js pathname to navigate to (e.g. "/practice")
 * @property {string}           section      - Sub-section within the page (e.g. "Employment & Labour Law")
 * @property {string}           snippet      - Context sentence for display; never invented, always from source data
 * @property {string}           icon         - SVG component name key (maps to icon registry in GlobalSearch)
 * @property {string[]}         keywords     - Explicit keyword tags attached at index time
 * @property {string[]}         aliases      - Hidden alias terms that route to this result
 * @property {SupportedLang}    language     - Language of this corpus entry
 * @property {number}           score        - Match quality, 0 (perfect) → 1 (weakest). Lower is better.
 * @property {string}           [image]      - Optional portrait / logo path
 * @property {string}           [abbr]       - Short code for practice areas (e.g. "M&A", "IP")
 * @property {string}           [category]   - Broad category for grouping (e.g. "corporate", "litigation")
 */

/**
 * Raw Fuse result envelope before normalisation.
 * @typedef {Object} FuseResult
 * @property {SearchResult}       item    - The corpus item
 * @property {number}             score   - Fuse raw score (0–1, lower = better)
 * @property {Object[]}           matches - Matched keys/indices for highlight
 * @property {number}             refIndex
 */

/**
 * State shape returned by useSearch hook.
 * @typedef {Object} SearchState
 * @property {string}         query            - Current input value
 * @property {Function}       setQuery         - Controlled query setter
 * @property {SearchResult[]} results          - Normalised, ranked results (max 20)
 * @property {boolean}        isOpen           - Whether the search overlay is visible
 * @property {Function}       open             - Open the overlay
 * @property {Function}       close            - Close and clear
 * @property {Function}       toggle           - Toggle open/close
 * @property {number}         selectedIndex    - Keyboard-focused result index
 * @property {Function}       selectNext       - Move highlight down
 * @property {Function}       selectPrev       - Move highlight up
 * @property {Function}       confirmSelection - Navigate to selected result
 * @property {boolean}        isLoading        - True while debounce timer is pending
 * @property {boolean}        hasResults       - True if results.length > 0
 * @property {boolean}        hasQuery         - True if query.trim().length >= MIN_QUERY_LENGTH
 */

/**
 * Corpus entry: the internal shape stored in the Fuse index.
 * Contains both display fields and multi-weight search fields.
 * @typedef {Object} CorpusEntry
 * @property {string}   id
 * @property {string}   title
 * @property {string}   type
 * @property {string}   page
 * @property {string}   url
 * @property {string}   section
 * @property {string}   snippet
 * @property {string}   icon
 * @property {string[]} keywords
 * @property {string[]} aliases
 * @property {string}   language
 * @property {string}   [image]
 * @property {string}   [abbr]
 * @property {string}   [category]
 * // Fuse-indexed fields (weighted separately):
 * @property {string}   _titleSearch      - weight 10: exact title match
 * @property {string}   _practiceSearch   - weight 8:  practice area name
 * @property {string}   _attorneySearch   - weight 7:  attorney name + initials
 * @property {string}   _serviceSearch    - weight 6:  service sub-items
 * @property {string}   _sectionSearch    - weight 5:  section heading
 * @property {string}   _navSearch        - weight 4:  navigation label
 * @property {string}   _keywordSearch    - weight 3:  keyword bag
 * @property {string}   _contentSearch    - weight 2:  body / bio / description
 * @property {string}   _aliasSearch      - weight 1:  hidden alias terms
 */

export const RESULT_TYPES = /** @type {const} */ ({
  PRACTICE:   'practice',
  ATTORNEY:   'attorney',
  INSIGHT:    'insight',
  PAGE:       'page',
  CSR:        'csr',
  CLIENT:     'client',
  CONTACT:    'contact',
  NAVIGATION: 'navigation',
});

export const SUPPORTED_LANGS = /** @type {const} */ (['en', 'ar', 'zh']);

export const MIN_QUERY_LENGTH = 2;
export const MAX_RESULTS      = 20;
export const DEBOUNCE_MS      = 200;
