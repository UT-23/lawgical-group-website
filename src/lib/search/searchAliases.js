/**
 * @file searchAliases.js
 * Synonym groups and hidden alias maps for the Lawgical search engine.
 *
 * SYNONYM_GROUPS  – bidirectional: any term in a group matches every other term.
 * ALIASES         – one-directional: user query → canonical result title.
 *
 * All maps are keyed by language so the correct set is applied per active locale.
 */

// ---------------------------------------------------------------------------
// ENGLISH
// ---------------------------------------------------------------------------

/**
 * Bidirectional synonym groups.
 * Searching any term expands the query to include all related terms.
 * Stored as flat arrays; the engine handles bidirectional expansion.
 *
 * @type {string[][]}
 */
export const SYNONYM_GROUPS_EN = [
  // Legal professionals
  ['lawyer', 'attorney', 'advocate', 'legal advisor', 'legal counsel', 'solicitor', 'barrister', 'counsel', 'legal expert', 'jurist'],

  // Corporate
  ['corporate', 'company', 'business', 'commercial', 'enterprise', 'corporation', 'corp'],
  ['corporate law', 'company law', 'business law', 'commercial law'],
  ['governance', 'compliance', 'regulatory', 'regulation', 'audit'],
  ['contract', 'agreement', 'MOU', 'MOA', 'NDA', 'SPA', 'term sheet', 'deed'],
  ['mergers', 'M&A', 'acquisition', 'takeover', 'deal', 'transaction', 'merger'],
  ['due diligence', 'DD', 'audit', 'investigation', 'review'],
  ['joint venture', 'JV', 'partnership', 'collaboration'],
  ['shareholder', 'stockholder', 'equity', 'shares', 'investor'],
  ['restructuring', 'reorganisation', 'reorganization', 'turnaround'],

  // Formation & setup
  ['business formation', 'company setup', 'company registration', 'incorporate', 'incorporation', 'set up company', 'starting a business'],
  ['free zone', 'freezone', 'free trade zone', 'FTZ', 'DIFC', 'ADGM', 'Jebel Ali', 'mainland LLC', 'offshore company'],

  // Litigation & dispute
  ['litigation', 'lawsuit', 'legal action', 'court case', 'dispute', 'claim', 'suing', 'sue', 'plaintiff', 'defendant'],
  ['arbitration', 'ADR', 'DIAC', 'ICC', 'LCIA', 'UNCITRAL', 'alternative dispute resolution', 'tribunal'],
  ['mediation', 'conciliation', 'settlement', 'negotiation'],
  ['judgment', 'judgment enforcement', 'execution', 'court order', 'injunction', 'attachment'],
  ['criminal', 'fraud', 'embezzlement', 'corruption', 'bribery', 'white-collar crime', 'money laundering'],
  ['cheque', 'bounced cheque', 'dishonoured cheque', 'returned cheque'],

  // Employment & HR
  ['employment', 'labour', 'labor', 'HR', 'human resources', 'workforce', 'employees'],
  ['employment dispute', 'labour dispute', 'wrongful termination', 'unfair dismissal', 'end of service', 'gratuity'],
  ['work visa', 'work permit', 'residence visa', 'employment contract'],

  // Real estate & property
  ['real estate', 'property', 'land', 'realty', 'immovable property'],
  ['developer', 'off-plan', 'strata title', 'freehold', 'leasehold'],
  ['lease', 'tenancy', 'rental', 'landlord', 'tenant', 'RERA'],
  ['construction', 'contractor', 'subcontractor', 'EPC', 'engineering'],

  // IP
  ['intellectual property', 'IP', 'trademark', 'trade mark', 'brand protection', 'brand'],
  ['copyright', 'copy right', 'author rights', 'creative works'],
  ['patent', 'invention', 'utility model'],
  ['domain name', 'cybersquatting'],

  // Finance & banking
  ['banking', 'finance', 'financial', 'bank', 'lender', 'credit'],
  ['loan', 'financing', 'lending', 'credit facility', 'overdraft', 'mortgage'],
  ['Islamic finance', 'Sharia finance', 'Murabaha', 'Ijara', 'Musharaka', 'Sukuk'],
  ['project finance', 'infrastructure finance', 'asset finance'],

  // Debt recovery
  ['debt recovery', 'debt collection', 'debt management', 'collections', 'collection', 'creditor', 'collect debt'],
  ['insolvency', 'bankruptcy', 'liquidation', 'winding up', 'insolvent', 'financial distress'],
  ['B2B debt', 'B2B collections', 'commercial debt'],
  ['pre-litigation', 'pre litigation', 'pre-legal', 'amicable recovery'],

  // Family & succession
  ['family business', 'family office', 'family firm'],
  ['succession', 'succession planning', 'inheritance', 'estate', 'wealth transfer'],
  ['trust', 'foundation', 'DIFC foundation', 'asset protection', 'wealth management'],

  // International
  ['international', 'cross-border', 'multi-jurisdictional', 'multinational', 'foreign'],
  ['GCC', 'Gulf', 'UAE', 'Dubai', 'Abu Dhabi', 'Saudi Arabia', 'Qatar'],
  ['tax', 'VAT', 'double tax treaty', 'DTT', 'transfer pricing'],

  // CSR & community
  ['CSR', 'corporate social responsibility', 'sustainability', 'ESG', 'community', 'philanthropy', 'charity'],
  ['education', 'scholarship', 'literacy', 'school', 'learning'],
  ['wellbeing', 'well-being', 'wellness', 'mental health', 'stress'],

  // LLA
  ['LLA', 'Lawgical Legal Alliance', 'alliance', 'network', 'international partners', 'law firm network'],

  // Contact & general
  ['contact', 'phone', 'email', 'address', 'office', 'location', 'headquarters', 'reach us'],
  ['appointment', 'consultation', 'consult', 'book', 'meeting', 'schedule'],
  ['careers', 'jobs', 'vacancies', 'hiring', 'recruitment', 'work with us'],
];

/**
 * Hidden alias map: user query (normalised lowercase) → canonical result title.
 * Applied BEFORE the Fuse search to boost or redirect queries.
 *
 * @type {Record<string, string>}
 */
export const ALIASES_EN = {
  // Professional titles
  'lawyer':           'attorneys',
  'advocate':         'attorneys',
  'solicitor':        'attorneys',
  'barrister':        'attorneys',
  'counsel':          'attorneys',
  'legal counsel':    'attorneys',
  'legal advisor':    'attorneys',

  // Business formation
  'company setup':        'Business Formation & Structuring',
  'set up company':       'Business Formation & Structuring',
  'set up a company':     'Business Formation & Structuring',
  'start a company':      'Business Formation & Structuring',
  'incorporate':          'Business Formation & Structuring',
  'incorporation':        'Business Formation & Structuring',
  'LLC':                  'Business Formation & Structuring',
  'llc setup':            'Business Formation & Structuring',
  'freezone':             'Business Formation & Structuring',
  'free zone':            'Business Formation & Structuring',
  'DIFC setup':           'Business Formation & Structuring',
  'ADGM setup':           'Business Formation & Structuring',
  'offshore':             'Business Formation & Structuring',
  'company registration': 'Business Formation & Structuring',

  // Litigation
  'lawsuit':          'Commercial Litigation & Dispute Resolution',
  'sue':              'Commercial Litigation & Dispute Resolution',
  'suing':            'Commercial Litigation & Dispute Resolution',
  'court case':       'Commercial Litigation & Dispute Resolution',
  'legal action':     'Commercial Litigation & Dispute Resolution',
  'civil case':       'Commercial Litigation & Dispute Resolution',
  'DIFC court':       'Commercial Litigation & Dispute Resolution',
  'Dubai court':      'Commercial Litigation & Dispute Resolution',
  'fraud':            'Commercial Litigation & Dispute Resolution',
  'criminal defense': 'Criminal Defense',
  'criminal defence': 'Criminal Defense',
  'criminal lawyer':  'Criminal Defense',
  'crime':            'Criminal Defense',
  'cheque case':      'Cheque & Judgment Executions',
  'bounced cheque':   'Cheque & Judgment Executions',
  'dishonoured cheque':'Cheque & Judgment Executions',

  // Arbitration
  'arbitration':      'Arbitration & Mediation',
  'DIAC':             'Arbitration & Mediation',
  'ICC arbitration':  'Arbitration & Mediation',
  'LCIA':             'Arbitration & Mediation',
  'mediation':        'Arbitration & Mediation',
  'ADR':              'Arbitration & Mediation',

  // Employment
  'employment dispute':    'Employment & Labour Law',
  'labour dispute':        'Employment & Labour Law',
  'wrongful termination':  'Employment & Labour Law',
  'unfair dismissal':      'Employment & Labour Law',
  'fired illegally':       'Employment & Labour Law',
  'end of service':        'Employment & Labour Law',
  'gratuity':              'Employment & Labour Law',
  'labour contract':       'Employment & Labour Law',

  // Real estate
  'property':         'Real Estate & Property Law',
  'real estate':      'Real Estate & Property Law',
  'off-plan':         'Real Estate & Property Law',
  'off plan':         'Real Estate & Property Law',
  'lease dispute':    'Real Estate & Property Law',
  'rental dispute':   'Real Estate & Property Law',
  'strata':           'Real Estate & Property Law',
  'RERA':             'Real Estate & Property Law',

  // IP
  'trademark':        'Intellectual Property Law',
  'trade mark':       'Intellectual Property Law',
  'brand protection': 'Intellectual Property Law',
  'patent':           'Intellectual Property Law',
  'copyright':        'Intellectual Property Law',
  'IP':               'Intellectual Property Law',
  'intellectual property': 'Intellectual Property Law',

  // Banking & Finance
  'bank':             'Banking & Finance Law',
  'banking':          'Banking & Finance Law',
  'loan':             'Banking & Finance Law',
  'mortgage':         'Banking & Finance Law',
  'finance':          'Banking & Finance Law',
  'Islamic finance':  'Banking & Finance Law',
  'Murabaha':         'Banking & Finance Law',
  'Sukuk':            'Banking & Finance Law',
  'Ijara':            'Banking & Finance Law',

  // M&A
  'merger':           'Mergers & Acquisitions',
  'M&A':              'Mergers & Acquisitions',
  'acquisition':      'Mergers & Acquisitions',
  'takeover':         'Mergers & Acquisitions',
  'buyout':           'Mergers & Acquisitions',
  'due diligence':    'Mergers & Acquisitions',

  // Governance
  'compliance':       'Corporate Governance & Compliance',
  'AML':              'Regulatory & Compliance Advisory',
  'anti-money laundering': 'Regulatory & Compliance Advisory',
  'money laundering': 'Regulatory & Compliance Advisory',
  'governance':       'Corporate Governance & Compliance',
  'board advisory':   'Corporate Governance & Compliance',

  // Debt recovery
  'debt':             'Debt Recovery & Insolvency',
  'debt collection':  'Debt Recovery & Insolvency',
  'debt recovery':    'Debt Recovery & Insolvency',
  'collect debt':     'Debt Recovery & Insolvency',
  'creditor':         'Debt Recovery & Insolvency',
  'bankruptcy':       'Debt Recovery & Insolvency',
  'insolvency':       'Debt Recovery & Insolvency',
  'liquidation':      'Debt Recovery & Insolvency',
  'B2B debt':         'Debt Recovery & Insolvency',
  'pre-litigation':   'Debt Recovery & Insolvency',

  // Family & succession
  'succession':           'Family Business & Succession Planning',
  'family office':        'Family Business & Succession Planning',
  'inheritance':          'Family Business & Succession Planning',
  'estate planning':      'Family Business & Succession Planning',
  'wealth management':    'Family Business & Succession Planning',

  // Cross-border
  'international':    'Cross-Border Transactions',
  'cross-border':     'Cross-Border Transactions',
  'foreign investment':'Cross-Border Transactions',

  // Contact
  'phone':            'Contact',
  'email':            'Contact',
  'address':          'Contact',
  'office':           'Contact',
  'location':         'Contact',
  'headquarters':     'Contact',
  'consult':          'Contact',
  'appointment':      'Contact',
  'book':             'Contact',
  'consultation':     'Contact',
  'reach us':         'Contact',
  'call us':          'Contact',

  // Careers
  'jobs':             'Careers',
  'vacancies':        'Careers',
  'hiring':           'Careers',
  'recruitment':      'Careers',
  'work with us':     'Careers',
  'join us':          'Careers',
};

// ---------------------------------------------------------------------------
// ARABIC
// ---------------------------------------------------------------------------

/** @type {string[][]} */
export const SYNONYM_GROUPS_AR = [
  ['محامي', 'محامية', 'مستشار قانوني', 'مستشارة قانونية', 'محامون', 'أحامي', 'وكيل'],
  ['شركة', 'شركات', 'قانون تجاري', 'قانون الشركات', 'أعمال'],
  ['تقاضي', 'محكمة', 'نزاع', 'دعوى', 'قضية', 'دعوى قضائية'],
  ['تحكيم', 'وساطة', 'DIAC', 'مركز دبي للتحكيم'],
  ['توظيف', 'عمل', 'موارد بشرية', 'قانون العمل', 'عمالة'],
  ['عقارات', 'ملكية عقارية', 'أراضي', 'إيجار', 'مستأجر'],
  ['ملكية فكرية', 'علامة تجارية', 'براءة اختراع', 'حقوق نشر'],
  ['بنوك', 'تمويل', 'قرض', 'تمويل إسلامي', 'مرابحة'],
  ['تحصيل ديون', 'ديون', 'إفلاس', 'تصفية', 'دائن'],
  ['تأسيس شركة', 'تسجيل شركة', 'منطقة حرة', 'DIFC', 'ADGM'],
  ['المسؤولية الاجتماعية', 'CSR', 'الاستدامة', 'التطوع'],
  ['اتصل', 'هاتف', 'بريد إلكتروني', 'عنوان', 'موقع', 'مكتب'],
];

/** @type {Record<string, string>} */
export const ALIASES_AR = {
  'محامي':              'المحامون',
  'مستشار قانوني':     'المحامون',
  'تأسيس شركة':        'تأسيس الشركات وهيكلتها',
  'تسجيل شركة':        'تأسيس الشركات وهيكلتها',
  'منطقة حرة':         'تأسيس الشركات وهيكلتها',
  'دعوى قضائية':       'التقاضي التجاري وتسوية النزاعات',
  'تحكيم':             'التحكيم والوساطة',
  'قانون العمل':       'قانون العمل والتوظيف',
  'عقارات':            'قانون العقارات والملكية',
  'علامة تجارية':      'قانون الملكية الفكرية',
  'ديون':              'تحصيل الديون والإعسار',
  'إفلاس':             'تحصيل الديون والإعسار',
  'وظائف':             'الوظائف',
  'اتصل بنا':          'تواصل معنا',
};

// ---------------------------------------------------------------------------
// CHINESE
// ---------------------------------------------------------------------------

/** @type {string[][]} */
export const SYNONYM_GROUPS_ZH = [
  ['律师', '法律顾问', '辩护律师', '代理律师', '法律咨询'],
  ['公司', '企业', '商业', '商事法', '公司法'],
  ['诉讼', '法院', '争议', '纠纷', '起诉', '案件'],
  ['仲裁', '调解', 'DIAC', '替代性争议解决'],
  ['劳动', '雇佣', '劳工法', '人力资源', '员工'],
  ['房地产', '物业', '租赁', '开发商', '房产'],
  ['知识产权', '商标', '专利', '著作权', '版权'],
  ['银行', '金融', '贷款', '伊斯兰金融', '穆拉巴哈'],
  ['债务', '催收', '破产', '清算', '债权人'],
  ['公司设立', '注册公司', '自由贸易区', '离岸公司'],
  ['社会责任', 'CSR', '可持续发展', '环保'],
  ['联系', '电话', '邮件', '地址', '办公室'],
];

/** @type {Record<string, string>} */
export const ALIASES_ZH = {
  '律师':           '执业律师',
  '法律顾问':       '执业律师',
  '公司设立':       '企业设立与重组',
  '注册公司':       '企业设立与重组',
  '自由区':         '企业设立与重组',
  '离岸公司':       '企业设立与重组',
  '诉讼':           '商业诉讼与争议解决',
  '仲裁':           '仲裁与调解',
  '劳动法':         '劳动雇佣法',
  '房地产':         '房地产与物业法',
  '商标':           '知识产权法',
  '专利':           '知识产权法',
  '债务催收':       '债务催收与破产重组',
  '破产':           '债务催收与破产重组',
  '工作':           '职业发展',
  '联系':           '联系我们',
};

// ---------------------------------------------------------------------------
// Exports by language
// ---------------------------------------------------------------------------

export const SYNONYM_GROUPS = { en: SYNONYM_GROUPS_EN, ar: SYNONYM_GROUPS_AR, zh: SYNONYM_GROUPS_ZH };
export const ALIASES        = { en: ALIASES_EN,        ar: ALIASES_AR,        zh: ALIASES_ZH        };
