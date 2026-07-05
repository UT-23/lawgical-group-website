/**
 * @file searchRanking.js
 * Fuse.js configuration, key weights, and post-search ranking logic.
 *
 * Type priority controls grouping order in the UI. Lower number = shown first.
 */

import { RESULT_TYPES } from './searchTypes';

// ---------------------------------------------------------------------------
// Fuse key weights
// ---------------------------------------------------------------------------

/**
 * Fuse keys with weights that correspond to the CorpusEntry search fields.
 * Adjust weights here; do NOT add/remove without updating buildCorpusEntry().
 */
export const FUSE_KEYS = [
  { name: '_titleSearch',    weight: 10 },
  { name: '_practiceSearch', weight: 8  },
  { name: '_attorneySearch', weight: 7  },
  { name: '_serviceSearch',  weight: 6  },
  { name: '_sectionSearch',  weight: 5  },
  { name: '_navSearch',      weight: 4  },
  { name: '_keywordSearch',  weight: 3  },
  { name: '_contentSearch',  weight: 2  },
  { name: '_aliasSearch',    weight: 1  },
];

// ---------------------------------------------------------------------------
// Fuse options
// ---------------------------------------------------------------------------

/**
 * Base Fuse.js options shared by all language indices.
 * `includeScore: true` is required for post-search ranking.
 */
export const FUSE_OPTIONS = {
  keys:               FUSE_KEYS,
  includeScore:       true,
  includeMatches:     false,   // disable for performance; enable if the UI needs highlights
  threshold:          0.35,    // 0 = exact only, 1 = match anything; 0.35 catches misspellings
  distance:           300,     // character window for ignoreLocation; large = whole-field scan
  ignoreLocation:     true,    // ignore where in the string the match occurs
  minMatchCharLength: 2,       // ignore single-character tokens
  shouldSort:         true,    // Fuse sorts by score before we apply type priority
  useExtendedSearch:  false,   // keep simple; extended operators confuse end users
  findAllMatches:     false,
  tokenize:           false,
};

// ---------------------------------------------------------------------------
// Type priority
// ---------------------------------------------------------------------------

/**
 * Result type display order. Lower index = rendered first.
 * Types absent from this list appear after all listed types.
 */
export const TYPE_PRIORITY_ORDER = [
  RESULT_TYPES.PRACTICE,
  RESULT_TYPES.ATTORNEY,
  RESULT_TYPES.PAGE,
  RESULT_TYPES.INSIGHT,
  RESULT_TYPES.CSR,
  RESULT_TYPES.CLIENT,
  RESULT_TYPES.CONTACT,
  RESULT_TYPES.NAVIGATION,
];

const TYPE_PRIORITY_MAP = Object.fromEntries(
  TYPE_PRIORITY_ORDER.map((type, i) => [type, i])
);

/**
 * Returns the display priority of a result type (lower = better).
 * Unknown types are ranked last.
 *
 * @param {string} type
 * @returns {number}
 */
export function getTypePriority(type) {
  const p = TYPE_PRIORITY_MAP[type];
  return p !== undefined ? p : TYPE_PRIORITY_ORDER.length;
}

// ---------------------------------------------------------------------------
// Score boost configuration
// ---------------------------------------------------------------------------

/**
 * Bonus subtracted from Fuse score (lower score = better rank).
 * Applied in rankResults() before final sort.
 *
 * @type {Record<string, number>}
 */
export const SCORE_BOOST = {
  [RESULT_TYPES.PRACTICE]:   0.05,
  [RESULT_TYPES.ATTORNEY]:   0.03,
  [RESULT_TYPES.PAGE]:       0.02,
  [RESULT_TYPES.INSIGHT]:    0.01,
  [RESULT_TYPES.CSR]:        0.00,
  [RESULT_TYPES.CLIENT]:     0.00,
  [RESULT_TYPES.CONTACT]:    0.00,
  [RESULT_TYPES.NAVIGATION]: 0.00,
};

// ---------------------------------------------------------------------------
// Ranking function
// ---------------------------------------------------------------------------

/**
 * Applies type priority + score boost on top of Fuse's raw score ordering.
 * The comparison is: lower score always wins; within the same rounded tier
 * (±0.05), type priority breaks the tie.
 *
 * @param {import('./searchTypes').FuseResult[]} fuseResults
 * @returns {import('./searchTypes').SearchResult[]}
 */
export function rankResults(fuseResults) {
  const withBoost = fuseResults.map(({ item, score }) => {
    const boost = SCORE_BOOST[item.type] ?? 0;
    const adjustedScore = Math.max(0, (score ?? 1) - boost);
    return { item, adjustedScore };
  });

  withBoost.sort((a, b) => {
    // Primary: adjusted score (ascending — lower is better)
    const scoreDiff = a.adjustedScore - b.adjustedScore;
    if (Math.abs(scoreDiff) > 0.05) return scoreDiff;

    // Secondary (within same score tier): type priority
    return getTypePriority(a.item.type) - getTypePriority(b.item.type);
  });

  return withBoost.map(({ item, adjustedScore }) => ({
    ...item,
    score: adjustedScore,
  }));
}
