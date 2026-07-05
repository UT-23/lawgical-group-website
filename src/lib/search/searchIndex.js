/**
 * @file searchIndex.js
 * Enterprise search corpus builder and memoized Fuse factory.
 *
 * Public API:
 *   buildSearchCorpus(lang)  → CorpusEntry[]
 *   getSearchIndex(lang)     → Fuse instance (memoized per language)
 *   clearSearchIndex()       → flushes the Fuse cache (e.g. after data refresh)
 */

import Fuse from 'fuse.js';

import { PRACTICE_AREAS, ATTORNEYS, INSIGHTS, NAV_LABELS } from '../data';
import { CLIENT_STORIES_VIDEOS, CLIENT_UNIVERSE }           from '../clientData';
import { CSR_VIDEOS }                                       from '../csrData';

/** Convert any string to a DOM-safe slug for use as an element id. */
function toSlug(str) {
  return String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** Slug a person name, stripping professional titles. */
function personSlug(name) {
  return String(name)
    .replace(/^(dr\.|mr\.|ms\.|mrs\.)\s*/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

import { RESULT_TYPES, SUPPORTED_LANGS }  from './searchTypes';
import { FUSE_OPTIONS }                   from './searchRanking';
import { buildSearchFields, extractSnippet, getIconKey } from './searchUtils';

// ---------------------------------------------------------------------------
// Language helpers
// ---------------------------------------------------------------------------

/**
 * Pick the localised string from an object that has en/ar/zh keys,
 * or fall back gracefully.
 *
 * @param {{ en?: string, ar?: string, zh?: string } | string} field
 * @param {'en'|'ar'|'zh'} lang
 * @returns {string}
 */
function loc(field, lang) {
  if (!field) return '';
  if (typeof field === 'string') return field;
  return field[lang] || field.en || '';
}

// ---------------------------------------------------------------------------
// Page manifest
// ---------------------------------------------------------------------------

/**
 * Static site pages with multilingual metadata.
 * Each entry is source-of-truth for navigation entries too.
 */
const SITE_PAGES = [
  {
    id: 'page_home',
    url: '/',
    en: { name: 'Home', section: 'Homepage', desc: 'The Lawgical Group homepage — strategic legal counsel for businesses in the UAE and GCC.' },
    ar: { name: 'الرئيسية', section: 'الصفحة الرئيسية', desc: 'الصفحة الرئيسية لمجموعة لاوجيكال — استشارات قانونية استراتيجية للأعمال في الإمارات وإقليم الخليج.' },
    zh: { name: '首页', section: '主页', desc: 'Lawgical Group 首页 — 为阿联酋及海湾地区企业提供战略性法律顾问服务。' },
    keywords: ['lawgical', 'home', 'homepage', 'welcome', 'law firm', 'dubai', 'UAE', 'GCC', 'legal services'],
    aliases:  ['start', 'main', 'landing', 'front page'],
  },
  {
    id: 'page_about',
    url: '/about',
    en: { name: 'About Us',   section: 'About',  desc: 'Our story, mission, and the values that define Lawgical Group as a premier UAE law firm.' },
    ar: { name: 'من نحن',     section: 'عن الشركة', desc: 'قصتنا وقيمنا ورؤيتنا في مجموعة لاوجيكال.' },
    zh: { name: '关于我们',   section: '关于',   desc: '我们的故事、使命以及定义 Lawgical Group 作为阿联酋顶级律师事务所的核心价值观。' },
    keywords: ['about', 'mission', 'vision', 'values', 'history', 'firm', 'who we are', 'our story'],
    aliases:  ['about us', 'company profile', 'our firm', 'overview'],
  },
  {
    id: 'page_practice',
    url: '/practice',
    en: { name: 'Practice Areas', section: 'Expertise', desc: 'Our 16 specialised practice areas covering corporate, litigation, real estate, IP, finance, and more.' },
    ar: { name: 'مجالات الممارسة', section: 'خبراتنا', desc: '16 مجالاً قانونياً متخصصاً في الشؤون المؤسسية والتقاضي والعقارات والملكية الفكرية والتمويل وغيرها.' },
    zh: { name: '业务领域', section: '专业领域', desc: '涵盖公司法、诉讼、房地产、知识产权、金融等16个专业业务领域。' },
    keywords: ['practice', 'expertise', 'legal services', 'specialisations', 'practice areas'],
    aliases:  ['services', 'what we do', 'legal areas', 'areas of law'],
  },
  {
    id: 'page_attorneys',
    url: '/attorneys',
    en: { name: 'Our Team',   section: 'Attorneys', desc: 'Meet our experienced legal team — lawyers, advocates, and specialists across every practice area.' },
    ar: { name: 'فريقنا',    section: 'المحامون', desc: 'تعرّف على فريقنا القانوني المتمرس من المحامين والمستشارين والمتخصصين.' },
    zh: { name: '执业律师', section: '律师团队', desc: '了解我们经验丰富的法律团队——涵盖各业务领域的律师、顾问及专家。' },
    keywords: ['team', 'lawyers', 'attorneys', 'advocates', 'partners', 'staff', 'people', 'professionals'],
    aliases:  ['our team', 'meet the team', 'lawyers', 'legal team', 'our lawyers'],
  },
  {
    id: 'page_clients',
    url: '/clients',
    en: { name: 'Clients',   section: 'Client Portfolio', desc: 'Our diverse client base spans 25+ industries across the UAE, GCC, and internationally.' },
    ar: { name: 'عملاؤنا',  section: 'محفظة العملاء',   desc: 'تغطي قاعدة عملائنا المتنوعة أكثر من 25 قطاعاً في الإمارات والخليج ودولياً.' },
    zh: { name: '合作伙伴', section: '客户案例',          desc: '我们多元化的客户群遍及阿联酋、海湾地区及国际25+行业。' },
    keywords: ['clients', 'portfolio', 'testimonials', 'case studies', 'success stories', 'partners'],
    aliases:  ['our clients', 'client stories', 'testimonials', 'success stories'],
  },
  {
    id: 'page_insights',
    url: '/insights',
    en: { name: 'Insights', section: 'Legal Insights', desc: 'In-depth legal commentary, analysis, and updates on UAE and international law.' },
    ar: { name: 'المستجدات', section: 'المستجدات القانونية', desc: 'تحليلات قانونية معمّقة ومستجدات حول القانون الإماراتي والدولي.' },
    zh: { name: '法律资讯', section: '法律动态',              desc: '深度法律解读、分析及阿联酋和国际法律最新动态。' },
    keywords: ['insights', 'articles', 'news', 'publications', 'legal updates', 'blog', 'commentary'],
    aliases:  ['articles', 'blog', 'news', 'legal news', 'law updates', 'publications'],
  },
  {
    id: 'page_csr',
    url: '/csr',
    en: { name: 'Corporate Social Responsibility', section: 'CSR', desc: 'Our community initiatives, sustainability programs, and ESG commitments across the UAE.' },
    ar: { name: 'المسؤولية الاجتماعية', section: 'CSR', desc: 'مبادراتنا المجتمعية وبرامج الاستدامة والتزاماتنا تجاه الحوكمة البيئية والاجتماعية.' },
    zh: { name: '企业社会责任', section: 'CSR', desc: '我们在阿联酋的社区倡议、可持续发展项目及ESG承诺。' },
    keywords: ['CSR', 'sustainability', 'community', 'ESG', 'social responsibility', 'environment', 'charity', 'philanthropy'],
    aliases:  ['community', 'charity', 'sustainability', 'ESG', 'social impact', 'giving back'],
  },
  {
    id: 'page_lla',
    url: '/lla',
    en: { name: 'Lawgical Legal Alliance', section: 'LLA', desc: 'Our global network of trusted legal partners spanning the GCC, Middle East, and beyond.' },
    ar: { name: 'تحالف لاوجيكال القانوني', section: 'LLA', desc: 'شبكتنا الدولية من الشركاء القانونيين الموثوقين في منطقة الخليج والشرق الأوسط وخارجها.' },
    zh: { name: 'LLA 联盟', section: 'Lawgical Legal Alliance', desc: '我们横跨海湾地区、中东及全球的值得信赖的法律合作伙伴网络。' },
    keywords: ['LLA', 'alliance', 'network', 'international', 'partners', 'global', 'GCC', 'legal network'],
    aliases:  ['legal alliance', 'international partners', 'law firm network', 'our network'],
  },
  {
    id: 'page_industries',
    url: '/',
    sectionId: 'industries',
    en: { name: 'Industries We Serve', section: 'Industries', desc: 'Lawgical Group serves clients across 12+ industries including construction, retail, finance, healthcare, technology, real estate, and logistics.' },
    ar: { name: 'القطاعات التي نخدمها', section: 'القطاعات', desc: 'تخدم مجموعة لاوجيكال العملاء في أكثر من 12 قطاعاً.' },
    zh: { name: '服务行业', section: '行业领域', desc: 'Lawgical Group 为建筑、零售、金融、医疗、科技、房地产等12+行业的客户提供服务。' },
    keywords: ['industries', 'sectors', 'construction', 'retail', 'finance', 'healthcare', 'technology', 'logistics', 'manufacturing', 'hospitality', 'real estate'],
    aliases:  ['industry', 'sectors we serve', 'what industries'],
  },
  {
    id: 'page_careers',
    url: '/careers',
    en: { name: 'Careers',   section: 'Join Our Team', desc: 'Explore open positions and join the Lawgical Group legal team in Dubai.' },
    ar: { name: 'الوظائف',  section: 'انضم إلى فريقنا', desc: 'استكشف الوظائف المتاحة وانضم إلى فريقنا القانوني في دبي.' },
    zh: { name: '职业发展', section: '加入我们',          desc: '探索职位空缺，加入 Lawgical Group 迪拜法律团队。' },
    keywords: ['careers', 'jobs', 'vacancies', 'hire', 'employment', 'join', 'work', 'positions', 'opportunities'],
    aliases:  ['jobs', 'work with us', 'hiring', 'recruitment', 'open positions', 'join us'],
  },
  {
    id: 'page_contact',
    url: '/contact',
    en: { name: 'Contact',  section: 'Get In Touch', desc: 'Contact Lawgical Group — phone +971 4 555 5555, email info@lawgicalgroup.com, Level 14 Boulevard Plaza Tower 1, Downtown Dubai.' },
    ar: { name: 'تواصل معنا', section: 'اتصل بنا',   desc: 'تواصل مع مجموعة لاوجيكال — هاتف: ‎+971 4 555 5555، بريد إلكتروني: info@lawgicalgroup.com، الطابق 14، برج بوليفارد بلازا 1، وسط مدينة دبي.' },
    zh: { name: '联系我们', section: '联系方式',        desc: '联系 Lawgical Group — 电话 +971 4 555 5555，邮箱 info@lawgicalgroup.com，地址：迪拜市中心 Boulevard Plaza Tower 1 14楼。' },
    keywords: ['contact', 'phone', 'email', 'address', 'office', 'location', 'Dubai', 'appointment', 'consult', 'book', 'reach us', '+971', 'downtown'],
    aliases:  ['call us', 'email us', 'office location', 'headquarters', 'get in touch', 'consultation', 'appointment'],
  },
];

// ---------------------------------------------------------------------------
// Corpus builders
// ---------------------------------------------------------------------------

/** @param {'en'|'ar'|'zh'} lang */
function buildPracticeEntries(lang) {
  const nav = NAV_LABELS[lang] || NAV_LABELS.en;

  return PRACTICE_AREAS.map(pa => {
    const title   = lang === 'en' ? pa.name : (lang === 'zh' ? pa.name : pa.name); // EN only currently
    const section = pa.name;
    const snippet = extractSnippet(pa.description, section.toLowerCase());
    const keywords = [pa.abbr, pa.category, 'legal', 'lawyer', 'law', 'UAE', 'Dubai'];

    const aliases = [];
    // Abbr always an alias
    if (pa.abbr && pa.abbr !== pa.name) aliases.push(pa.abbr);

    return {
      id:        `practice_${pa.id}`,
      title:     pa.name,
      type:      RESULT_TYPES.PRACTICE,
      page:      nav.practice || 'Practice Areas',
      url:       '/practice',
      sectionId: `practice-${toSlug(pa.name)}`,
      section:   pa.name,
      snippet,
      icon:      getIconKey(RESULT_TYPES.PRACTICE, pa.category),
      keywords,
      aliases,
      language:  lang,
      abbr:      pa.abbr,
      category:  pa.category,
      ...buildSearchFields({
        titleSearch:    pa.name,
        practiceSearch: pa.name + ' ' + pa.abbr,
        serviceSearch:  pa.summary,
        sectionSearch:  pa.category,
        navSearch:      nav.practice || 'Practice Areas',
        keywords,
        content:        pa.description + ' ' + pa.summary,
        aliases,
      }),
    };
  });
}

/** @param {'en'|'ar'|'zh'} lang */
function buildAttorneyEntries(lang) {
  const nav = NAV_LABELS[lang] || NAV_LABELS.en;

  return ATTORNEYS.map(a => {
    const isZh = lang === 'zh';
    const name    = isZh ? (a.nameZh || a.name) : a.name;
    const title   = isZh ? (a.titleZh || a.title) : a.title;
    const practice = isZh ? (a.practiceZh || a.practice) : a.practice;
    const bio     = isZh ? (a.bioZh || a.bio) : a.bio;
    const snippet = extractSnippet(bio, name.toLowerCase());

    const keywords = [
      a.name,
      a.initials,
      a.title,
      a.practice,
      a.category,
      ...(a.languages || []),
      'attorney', 'lawyer', 'team', 'legal professional',
    ].filter(Boolean);

    const aliases = [a.name, a.initials, a.title, a.practice].filter(Boolean);

    const slug = personSlug(a.name);
    return {
      id:        `attorney_${a.id}`,
      title:     name,
      type:      RESULT_TYPES.ATTORNEY,
      page:      nav.attorneys || 'Attorneys',
      url:       '/attorneys',
      sectionId: slug,
      section:   title,
      snippet,
      icon:      getIconKey(RESULT_TYPES.ATTORNEY),
      keywords,
      aliases,
      language: lang,
      image:    a.image,
      category: a.category,
      ...buildSearchFields({
        titleSearch:    name,
        practiceSearch: practice,
        attorneySearch: name + ' ' + a.initials + ' ' + a.name,
        sectionSearch:  title,
        navSearch:      nav.attorneys || 'Attorneys',
        keywords,
        content:        bio + ' ' + a.education,
        aliases,
      }),
    };
  });
}

/** @param {'en'|'ar'|'zh'} lang */
function buildInsightEntries(lang) {
  const nav = NAV_LABELS[lang] || NAV_LABELS.en;

  return INSIGHTS.map(ins => {
    const isZh = lang === 'zh';
    const title   = isZh ? (ins.titleZh   || ins.title)   : ins.title;
    const category = isZh ? (ins.categoryZh || ins.category) : ins.category;
    const snippet = isZh ? (ins.snippetZh  || ins.snippet) : ins.snippet;

    const keywords = [category, ins.category, 'insight', 'article', 'legal update', 'news', 'law', 'UAE'];

    return {
      id:        `insight_${ins.id}`,
      title,
      type:      RESULT_TYPES.INSIGHT,
      page:      nav.insights || 'Insights',
      url:       '/insights',
      sectionId: `insight-${ins.id}`,
      section:   category,
      snippet,
      icon:      getIconKey(RESULT_TYPES.INSIGHT),
      keywords,
      aliases:  [ins.category, ins.title],
      language: lang,
      category: ins.category,
      ...buildSearchFields({
        titleSearch:  title,
        sectionSearch: category,
        navSearch:    nav.insights || 'Insights',
        keywords,
        content:      snippet + ' ' + ins.title,
        aliases:      [ins.category, ins.title],
      }),
    };
  });
}

/** @param {'en'|'ar'|'zh'} lang */
function buildCSREntries(lang) {
  return CSR_VIDEOS.map(v => {
    const isZh    = lang === 'zh';
    const isAr    = lang === 'ar';
    const title   = isZh ? (v.titleZh || v.title) : v.title;
    const summary = isZh ? (v.summaryZh || v.summary) : isAr ? (v.summaryAr || v.summary) : v.summary;

    const keywords = [v.category, 'CSR', 'sustainability', 'community', 'ESG', 'charity', 'responsibility'];

    return {
      id:       `csr_${v.id}`,
      title,
      type:     RESULT_TYPES.CSR,
      page:     'CSR',
      url:      '/csr',
      section:  v.category,
      snippet:  summary,
      icon:     getIconKey(RESULT_TYPES.CSR),
      keywords,
      aliases:  [v.title, v.category, 'corporate social responsibility'],
      language: lang,
      category: v.category,
      ...buildSearchFields({
        titleSearch:  title,
        sectionSearch: v.category,
        navSearch:    'CSR corporate social responsibility',
        keywords,
        content:      summary + ' ' + v.title,
        aliases:      [v.title, v.category, 'corporate social responsibility'],
      }),
    };
  });
}

/** @param {'en'|'ar'|'zh'} lang */
function buildClientStoryEntries(lang) {
  return CLIENT_STORIES_VIDEOS.map(v => {
    const isZh    = lang === 'zh';
    const isAr    = lang === 'ar';
    const title   = isZh ? (v.titleZh || v.title) : v.title;
    const summary = isZh ? (v.summaryZh || v.summary) : isAr ? (v.summaryAr || v.summary) : v.summary;
    const role    = isZh ? (v.roleZh || v.role) : v.role;

    const keywords = ['client', 'testimonial', 'case study', 'success', v.client, role, v.title];

    return {
      id:        `client_story_${v.id}`,
      title,
      type:      RESULT_TYPES.CLIENT,
      page:      'Clients',
      url:       '/clients',
      sectionId: 'clients-mosaic',
      section:   v.client + ' · ' + role,
      snippet:   summary,
      icon:      getIconKey(RESULT_TYPES.CLIENT),
      keywords,
      aliases:  [v.client, v.title, 'testimonial', 'case study'],
      language: lang,
      ...buildSearchFields({
        titleSearch:  title,
        sectionSearch: role,
        attorneySearch: v.client,
        keywords,
        content:      summary + ' ' + v.title + ' ' + v.client,
        aliases:      [v.client, v.title, 'testimonial'],
      }),
    };
  });
}

/** @param {'en'|'ar'|'zh'} lang */
function buildClientLogoEntries(lang) {
  return CLIENT_UNIVERSE.map(c => {
    const isAr = lang === 'ar';
    const category = isAr ? (c.catAr || c.catEn) : c.catEn;

    const keywords = [c.name, category, 'client', 'partner', 'company'];

    return {
      id:       `client_logo_${c.id}`,
      title:    c.name,
      type:     RESULT_TYPES.CLIENT,
      page:     'Clients',
      url:      '/clients',
      section:  category,
      snippet:  `${c.name} — ${category} client`,
      icon:     getIconKey(RESULT_TYPES.CLIENT),
      keywords,
      aliases:  [c.name, c.catEn, category],
      language: lang,
      image:    c.path,
      category: c.catEn,
      ...buildSearchFields({
        titleSearch:  c.name,
        sectionSearch: category,
        keywords,
        content:      c.name + ' ' + category,
        aliases:      [c.name, c.catEn],
      }),
    };
  });
}

/** @param {'en'|'ar'|'zh'} lang */
function buildPageEntries(lang) {
  const nav = NAV_LABELS[lang] || NAV_LABELS.en;

  return SITE_PAGES.map(p => {
    const meta    = p[lang] || p.en;
    const navLabel = nav[p.id.replace('page_', '')] || meta.name;

    return {
      id:        p.id,
      title:     meta.name,
      type:      RESULT_TYPES.PAGE,
      page:      meta.name,
      url:       p.url,
      sectionId: p.sectionId || null,
      section:   meta.section,
      snippet:   meta.desc,
      icon:      getIconKey(RESULT_TYPES.PAGE),
      keywords:  p.keywords,
      aliases:   p.aliases,
      language:  lang,
      ...buildSearchFields({
        titleSearch:  meta.name,
        sectionSearch: meta.section,
        navSearch:    navLabel,
        keywords:     p.keywords,
        content:      meta.desc,
        aliases:      p.aliases,
      }),
    };
  });
}

/** @param {'en'|'ar'|'zh'} lang */
function buildContactEntry(lang) {
  const contacts = {
    en: {
      title:   'Contact Us',
      snippet: 'Lawgical Group, Level 14, Boulevard Plaza Tower 1, Downtown Dubai, UAE. Phone: +971 4 555 5555. Email: info@lawgicalgroup.com.',
    },
    ar: {
      title:   'اتصل بنا',
      snippet: 'مجموعة لاوجيكال، الطابق 14، برج بوليفارد بلازا 1، وسط مدينة دبي، الإمارات. هاتف: ‎+971 4 555 5555. بريد إلكتروني: info@lawgicalgroup.com.',
    },
    zh: {
      title:   '联系我们',
      snippet: 'Lawgical Group，迪拜市中心 Boulevard Plaza Tower 1 14楼，阿联酋。电话：+971 4 555 5555。邮箱：info@lawgicalgroup.com。',
    },
  };

  const entry = contacts[lang] || contacts.en;
  const keywords = [
    '+971 4 555 5555', 'info@lawgicalgroup.com',
    'Level 14', 'Boulevard Plaza', 'Downtown Dubai',
    'phone', 'email', 'address', 'office', 'contact', 'location', 'appointment', 'consult',
  ];

  return [{
    id:       'contact_main',
    title:    entry.title,
    type:     RESULT_TYPES.CONTACT,
    page:     'Contact',
    url:      '/contact',
    section:  'Get In Touch',
    snippet:  entry.snippet,
    icon:     getIconKey(RESULT_TYPES.CONTACT),
    keywords,
    aliases:  ['book', 'appointment', 'consultation', 'reach us', 'headquarters', 'HQ', 'call', 'email'],
    language: lang,
    ...buildSearchFields({
      titleSearch:  entry.title,
      navSearch:    'contact',
      keywords,
      content:      entry.snippet,
      aliases:      ['appointment', 'consultation', 'phone', 'email', 'address'],
    }),
  }];
}

// ---------------------------------------------------------------------------
// Corpus assembly
// ---------------------------------------------------------------------------

/**
 * Build the complete, flat search corpus for the given language.
 * Order matters: practices → attorneys → pages → insights → CSR → clients → contact.
 *
 * @param {'en'|'ar'|'zh'} lang
 * @returns {import('./searchTypes').CorpusEntry[]}
 */
export function buildSearchCorpus(lang) {
  const l = SUPPORTED_LANGS.includes(lang) ? lang : 'en';
  return [
    ...buildPracticeEntries(l),
    ...buildAttorneyEntries(l),
    ...buildPageEntries(l),
    ...buildInsightEntries(l),
    ...buildCSREntries(l),
    ...buildClientStoryEntries(l),
    ...buildClientLogoEntries(l),
    ...buildContactEntry(l),
  ];
}

// ---------------------------------------------------------------------------
// Fuse factory — memoized
// ---------------------------------------------------------------------------

/** @type {Map<string, Fuse>} */
const fuseCache = new Map();

/**
 * Return a memoized Fuse instance for the given language.
 * Built once per language per session; subsequent calls return the cached instance.
 *
 * @param {'en'|'ar'|'zh'} lang
 * @returns {Fuse}
 */
export function getSearchIndex(lang) {
  const key = SUPPORTED_LANGS.includes(lang) ? lang : 'en';
  if (!fuseCache.has(key)) {
    const corpus = buildSearchCorpus(key);
    fuseCache.set(key, new Fuse(corpus, FUSE_OPTIONS));
  }
  return fuseCache.get(key);
}

/**
 * Flush the Fuse instance cache.
 * Call this if the underlying data changes at runtime (e.g. hot-reload in dev).
 */
export function clearSearchIndex() {
  fuseCache.clear();
}
