import React, { useState, useEffect, useRef } from 'react';
// Attorneys (with spotlight and sibling dimming) + Insights (with custom carousel)
// Exports: AttorneysPage, InsightsPage

function personSlug(name) {
  return String(name)
    .replace(/^(dr\.|mr\.|ms\.|mrs\.)\s*/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function AttorneyModal({ attorney, onClose, lang, onNav }) {
  const a = attorney;
  useEffect(() => {
    const h = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', h);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div 
      className="modal-overlay fixed inset-0 z-[1000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
      role="dialog" 
      aria-modal="true" 
      aria-label={`Profile: ${a.name}`} 
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal-box bg-[var(--background)] border border-[var(--color-border)] rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
        <div className="modal-close p-6 pb-0 flex justify-end sticky top-0 bg-[var(--background)] z-10">
          <button className="modal-close-btn w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[var(--text-secondary)] hover:bg-brand-gold hover:text-brand-navy transition-colors" onClick={onClose} aria-label="Close profile">✕</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          {/* Photo col */}
          <div className="md:col-span-4 bg-gradient-to-b from-brand-charcoal to-brand-navy min-h-[280px] flex items-center justify-center relative overflow-hidden">
            {a.image ? (
              <img src={a.image} alt={a.name} className="w-full h-full object-cover" />
            ) : (
              <span className="font-heading text-6xl font-bold text-[var(--text-secondary)]/20">{a.initials}</span>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent opacity-80"></div>
          </div>
          {/* Info col */}
          {(() => {
            const activeLang = lang || 'en';
            const name = activeLang === 'zh' ? (a.nameZh || a.name) : a.name;
            const title = activeLang === 'zh' ? (a.titleZh || a.title) : a.title;
            const prac = activeLang === 'zh' ? (a.practiceZh || a.practice) : a.practice;
            const bio = activeLang === 'zh' ? (a.bioZh || a.bio) : a.bio;
            const edu = activeLang === 'zh' ? (a.educationZh || a.education) : a.education;
            
            const T = {
              en: { eduHeader: 'Education', contactBtn: `Contact ${a.name.split(' ')[0]}`, closeBtn: 'Close', langMap: { 'English':'English', 'Arabic':'Arabic', 'Hindi':'Hindi', 'Tagalog':'Tagalog', 'Urdu':'Urdu' } },
              ar: { eduHeader: 'التعليم', contactBtn: `اتصل بـ ${a.name.split(' ')[0]}`, closeBtn: 'إغلاق', langMap: { 'English':'الإنجليزية', 'Arabic':'العربية', 'Hindi':'الهندية', 'Tagalog':'التاغالوغية', 'Urdu':'الأردية' } },
              zh: { eduHeader: '教育背景 / 职业履历', contactBtn: `联系 ${name.split(' ')[0]}`, closeBtn: '关闭', langMap: { 'English':'英语', 'Arabic':'阿拉伯语', 'Hindi':'印地语', 'Tagalog':'他加禄语', 'Urdu':'乌尔都语' } }
            }[activeLang] || {};
            
            return (
              <div className="md:col-span-8 p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-body font-bold text-brand-gold uppercase tracking-widest block mb-2">{title}</span>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--text-primary)] mb-2">{name}</h2>
                  <div className="text-xs text-[var(--text-secondary)] mb-6">{prac}</div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {a.languages.map(l => (
                      <span key={l} className="text-[10px] font-semibold bg-brand-gold/15 text-brand-gold px-3 py-1 rounded">
                        {T.langMap?.[l] || l}
                      </span>
                    ))}
                  </div>
                  
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6">{bio}</p>
                  
                  <div className="border-t border-[var(--color-border)] pt-6 mb-8">
                    <span className="text-[10px] font-body font-bold text-[var(--text-secondary)] uppercase tracking-wider block mb-2">{T.eduHeader}</span>
                    <div className="text-xs text-[var(--text-primary)] leading-relaxed">{edu}</div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <button className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={() => { onNav('contact'); onClose(); }}>
                    {T.contactBtn}
                  </button>
                  <button className="btn btn-outline-white border border-[var(--color-border)] hover:bg-[var(--color-accent-muted)] text-[var(--text-primary)] px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={onClose}>
                    {T.closeBtn}
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}

function AttorneyCard({ a, lang }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleCardClick = (e) => {
    if (window.getSelection().toString()) return;
    setIsFlipped(v => !v);
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <div
      className={`attorney-card-flip-wrap ${isFlipped ? 'flipped' : ''}`}
      onClick={handleCardClick}
      onMouseMove={handleMouseMove}
      data-cursor-tooltip={isFlipped ? "Flip Back" : "View Bio"}
    >
      {(() => {
        const activeLang = lang || 'en';
        const name = activeLang === 'zh' ? (a.nameZh || a.name) : a.name;
        const title = activeLang === 'zh' ? (a.titleZh || a.title) : a.title;
        const prac = activeLang === 'zh' ? (a.practiceZh || a.practice) : a.practice;
        const bio = activeLang === 'zh' ? (a.bioZh || a.bio) : a.bio;
        const edu = activeLang === 'zh' ? (a.educationZh || a.education) : a.education;

        const T = {
          en: {
            readBio: 'Read Bio →', practiceLabel: 'Practice Area', eduLabel: 'Credentials / Education',
            langLabel: 'Languages', bioLabel: 'Biography', flipLabel: 'Click to flip', backLabel: '← Back',
            langMap: { 'English':'English', 'Arabic':'Arabic', 'Hindi':'Hindi', 'Tagalog':'Tagalog', 'Urdu':'Urdu' }
          },
          ar: {
            readBio: 'عرض السيرة ←', practiceLabel: 'مجال التخصص', eduLabel: 'المؤهلات / التعليم',
            langLabel: 'اللغات', bioLabel: 'السيرة الذاتية', flipLabel: 'انقر للقلب', backLabel: 'الخلف →',
            langMap: { 'English':'الإنجليزية', 'Arabic':'العربية', 'Hindi':'الهندية', 'Tagalog':'التاغالوغية', 'Urdu':'الأردية' }
          },
          zh: {
            readBio: '阅读简历 →', practiceLabel: '业务领域', eduLabel: '教育背景 / 履历',
            langLabel: '工作语言', bioLabel: '个人简介', flipLabel: '点击卡片翻转', backLabel: '返回正面 ←',
            langMap: { 'English':'英语', 'Arabic':'阿拉伯语', 'Hindi':'印地语', 'Tagalog':'他加禄语', 'Urdu':'乌尔都语' }
          }
        }[activeLang] || {};

        return (
          <div className="attorney-card-inner">
            {/* Front side */}
            <div className="attorney-card-front bg-[var(--card)] border-[var(--color-border)] text-[var(--text-primary)]">
              <div className="spotlight-container aspect-[4/5] bg-gradient-to-b from-brand-charcoal to-brand-navy flex items-center justify-center relative overflow-hidden">
                <div className="spotlight-overlay"></div>
                {a.image ? (
                  <img src={a.image} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 relative z-0" style={{ objectPosition: a.focalPoint || 'center top' }} />
                ) : (
                  <span className="attorney-initials text-[var(--text-secondary)]/20 font-heading text-6xl font-bold">{a.initials}</span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent z-10 opacity-60"></div>
              </div>
              <div className="attorney-info p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="attorney-name text-lg font-heading font-bold text-[var(--text-primary)] mb-1">{name}</div>
                  <div className="attorney-title text-[10px] font-body font-bold text-brand-gold uppercase tracking-wider mb-2">{title}</div>
                  <p className="attorney-practice text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-3">{bio}</p>
                </div>
                <div className="border-t border-[var(--color-border)] pt-3 flex items-center justify-between mt-4">
                  <div className="flex flex-wrap gap-1">
                    {a.languages.slice(0, 2).map(l => (
                      <span key={l} className="text-[9px] font-bold bg-brand-gold/15 text-brand-gold px-2 py-0.5 rounded">
                        {T.langMap?.[l] || l}
                      </span>
                    ))}
                    {a.languages.length > 2 && (
                      <span className="text-[9px] font-bold bg-brand-gold/15 text-brand-gold px-2 py-0.5 rounded">+{a.languages.length - 2}</span>
                    )}
                  </div>
                  <span className="text-[10px] font-body font-bold text-brand-gold uppercase tracking-wider">
                    {T.readBio}
                  </span>
                </div>
              </div>
            </div>

            {/* Back side */}
            <div className="attorney-card-back bg-[var(--card)] border-[var(--color-accent)] text-[var(--text-primary)]">
              <div className="flex flex-col h-full justify-between">
                <div className="attorney-card-back-content select-text">
                  <span className="text-[9px] font-body font-bold text-brand-gold uppercase tracking-widest block mb-1">{title}</span>
                  <h4 className="text-lg font-heading font-bold text-[var(--text-primary)] mb-3">{name}</h4>
                  
                  <div className="mb-4">
                    <span className="text-[9px] uppercase tracking-wider text-[var(--text-secondary)] font-bold block mb-1">{T.practiceLabel}</span>
                    <span className="text-xs text-[var(--text-primary)] font-semibold">{prac}</span>
                  </div>
                  
                  <div className="mb-4">
                    <span className="text-[9px] uppercase tracking-wider text-[var(--text-secondary)] font-bold block mb-1">{T.eduLabel}</span>
                    <span className="text-xs text-[var(--text-primary)]">{edu}</span>
                  </div>

                  <div className="mb-4">
                    <span className="text-[9px] uppercase tracking-wider text-[var(--text-secondary)] font-bold block mb-1">{T.langLabel}</span>
                    <div className="flex flex-wrap gap-1">
                      {a.languages.map(l => (
                        <span key={l} className="text-[9px] font-bold bg-brand-gold/15 text-brand-gold px-2 py-0.5 rounded">
                          {T.langMap?.[l] || l}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-2">
                    <span className="text-[9px] uppercase tracking-wider text-[var(--text-secondary)] font-bold block mb-1">{T.bioLabel}</span>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{bio}</p>
                  </div>
                </div>
                
                <div className="border-t border-[var(--color-border)] pt-3 flex justify-between items-center mt-3">
                  <span className="text-[9px] text-[var(--text-secondary)] uppercase tracking-wider font-semibold">{T.flipLabel}</span>
                  <button
                    type="button"
                    className="text-[10px] font-body font-bold text-brand-gold uppercase tracking-wider hover:underline"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsFlipped(false);
                    }}
                  >
                    {T.backLabel}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

const INSIGHT_IMAGES = {
  'Corporate Law': '/images/insights/corporate_law.png',
  'Transactions': '/images/insights/transactions.png',
  'Employment': '/images/insights/employment.png',
  'Regulatory': '/images/insights/regulatory.png',
  'Arbitration': '/images/insights/arbitration.png',
  'Real Estate': '/images/insights/real_estate.png'
};

export default function AttorneysPage({ attorneys, onNav, lang }) {
  const [filter, setFilter] = useState('all');
  const [modal, setModal] = useState(null);
  
  const filterOptions = {
    en: [
      { key: 'all', label: 'All Attorneys' },
      { key: 'corporate', label: 'Corporate' },
      { key: 'litigation', label: 'Litigation' },
      { key: 'advisory', label: 'Advisory' },
      { key: 'property', label: 'Property & Finance' },
    ],
    ar: [
      { key: 'all', label: 'جميع المحامين' },
      { key: 'corporate', label: 'الشركات' },
      { key: 'litigation', label: 'التقاضي' },
      { key: 'advisory', label: 'الاستشارات' },
      { key: 'property', label: 'العقارات والتمويل' },
    ],
    zh: [
      { key: 'all', label: '全体成员' },
      { key: 'corporate', label: '公司事务部' },
      { key: 'litigation', label: '诉讼仲裁部' },
      { key: 'advisory', label: '综合顾问部' },
      { key: 'property', label: '房产金融部' },
    ]
  }[lang] || [
    { key: 'all', label: 'All Attorneys' },
    { key: 'corporate', label: 'Corporate' },
    { key: 'litigation', label: 'Litigation' },
    { key: 'advisory', label: 'Advisory' },
    { key: 'property', label: 'Property & Finance' },
  ];
  
  const filtered = filter === 'all' ? attorneys : attorneys.filter(a => a.category === filter);

  const T = {
    en: {
      eyebrow: 'Our People',
      title: 'Our Legal Team',
      desc: 'Experienced lawyers with deep regional knowledge and international pedigree, committed to your success.'
    },
    ar: {
      eyebrow: 'فريقنا',
      title: 'فريقنا القانوني',
      desc: 'محامون ذوو خبرة ومعرفة إقليمية عميقة ومؤهلات دولية، ملتزمون بنجاحكم.'
    },
    zh: {
      eyebrow: '优秀团队',
      title: '执业律师团队',
      desc: '汇聚阻碍本土经验与国际化专业背景的资深律师，竭诚护航您的商业成功。'
    }
  }[lang] || {};

  return (
    <main className="bg-[var(--background)] text-[var(--text-primary)]">
      {modal && <AttorneyModal attorney={modal} onClose={() => setModal(null)} lang={lang} onNav={onNav} />}

      <section className="section bg-[var(--surface)] pt-32 pb-24 border-b border-[var(--color-border)]">
        <div className="container">
          <div style={{ maxWidth: 600 }}>
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--text-primary)] mb-6">{T.title}</h1>
            <div className="divider bg-brand-gold w-12 h-[2px] mb-8"></div>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
              {T.desc}
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-[var(--background)]">
        <div className="container">
          <div className="filter-tabs flex flex-wrap gap-2 mb-12">
            {filterOptions.map(o => (
              <button 
                key={o.key} 
                className={`filter-tab segmented-chip ${filter === o.key ? 'active' : ''}`} 
                onClick={() => setFilter(o.key)}
              >
                {o.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 attorneys-grid-container">
            {filtered.map(a => {
              const slug = personSlug(a.name);
              return (
                <div key={a.id} id={slug}>
                  <AttorneyCard a={a} lang={lang} />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

function InsightsCarousel({ insights, lang }) {
  const [idx, setIdx] = useState(0);
  const visible = 3;
  const max = insights.length - visible;

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div 
          className="flex gap-6"
          style={{
            transform: `translateX(calc(-${idx * (100 / visible)}% - ${idx * 8}px))`,
            transition: 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
        >
          {insights.map(ins => {
            const cat = lang === 'zh' ? (ins.categoryZh || ins.category) : (lang === 'ar' ? (ins.categoryAr || ins.category) : ins.category);
            const title = lang === 'zh' ? (ins.titleZh || ins.title) : (lang === 'ar' ? (ins.titleAr || ins.title) : ins.title);
            const snippet = lang === 'zh' ? (ins.snippetZh || ins.snippet) : (lang === 'ar' ? (ins.snippetAr || ins.snippet) : ins.snippet);
            const date = lang === 'zh' ? (ins.dateZh || ins.date) : (lang === 'ar' ? (ins.dateAr || ins.date) : ins.date);
            const readBtnText = { en: 'Read Article →', ar: 'اقرأ المزيد ←', zh: '阅读全文 →' }[lang] || 'Read Article →';
            const imageUrl = INSIGHT_IMAGES[ins.category] || INSIGHT_IMAGES['Corporate Law'];

            return (
              <div key={ins.id} id={`insight-${ins.id}`} style={{ flex: `0 0 calc(${100 / visible}% - 16px)`, minWidth: 0 }}>
                <div className="insight-card border border-[var(--color-border)] rounded-lg overflow-hidden group transition-all duration-300 flex flex-col h-full bg-[var(--color-bg-card)]">
                  {/* Background Image Wrap */}
                  <div className="insight-card-bg-wrap">
                    <img src={imageUrl} alt="" className="insight-card-bg-image" />
                    <div className="insight-card-bg-overlay"></div>
                  </div>

                  <div className="relative z-10 flex flex-col h-full">
                    {/* Top 35-40%: Contextual image */}
                    <div className="insight-card-img h-48 overflow-hidden relative">
                      <img src={imageUrl} alt="" className="insight-card-img-bg" />
                    </div>
                    {/* Bottom 60-65%: Text content */}
                    <div className="insight-card-body p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="insight-category bg-brand-gold/15 text-brand-gold text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded inline-block mb-3">{cat}</span>
                        <h3 className="insight-title text-base font-heading font-bold text-[var(--text-primary)] mb-2 group-hover:text-brand-gold transition-colors">{title}</h3>
                        <p className="insight-snippet text-[var(--text-secondary)] text-xs leading-relaxed mb-6 line-clamp-3">{snippet}</p>
                      </div>
                      <div className="insight-meta flex items-center justify-between text-xs text-[var(--text-secondary)] border-t border-[var(--color-border)]/20 pt-3">
                        <span>{date}</span>
                        <span className="text-brand-gold font-bold transition-colors group-hover:underline">{readBtnText}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Controls */}
      {max > 0 && (
        <div className="flex justify-center gap-4 mt-8">
          <button
            className="w-8 h-8 rounded-full border border-[var(--color-border)] flex items-center justify-center hover:border-brand-gold text-[var(--text-secondary)] hover:text-brand-gold transition-colors disabled:opacity-30 disabled:pointer-events-none"
            onClick={() => setIdx(i => Math.max(0, i - 1))}
            disabled={idx === 0}
            aria-label="Previous insights"
          >
            ←
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: max + 1 }).map((_, i) => (
              <button 
                key={i} 
                onClick={() => setIdx(i)} 
                className={`w-2 h-2 rounded-full transition-all duration-300 ${i === idx ? 'w-4 bg-brand-gold' : 'bg-white/20'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <button
            className="w-8 h-8 rounded-full border border-[var(--color-border)] flex items-center justify-center hover:border-brand-gold text-[var(--text-secondary)] hover:text-brand-gold transition-colors disabled:opacity-30 disabled:pointer-events-none"
            onClick={() => setIdx(i => Math.min(max, i + 1))}
            disabled={idx >= max}
            aria-label="Next insights"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}

function InsightsPage({ insights, lang }) {
  const [activeCategory, setActiveCategory] = useState('all');
  
  const categories = {
    en: [
      { key: 'all', label: 'All Insights' },
      { key: 'Corporate Law', label: 'Corporate Law' },
      { key: 'Transactions', label: 'Transactions' },
      { key: 'Employment', label: 'Employment' },
      { key: 'Real Estate', label: 'Real Estate' },
    ],
    ar: [
      { key: 'all', label: 'جميع المقالات' },
      { key: 'Corporate Law', label: 'قانون الشركات' },
      { key: 'Transactions', label: 'الدمج والاستحواذ' },
      { key: 'Employment', label: 'قانون العمل' },
      { key: 'Real Estate', label: 'قانون العقارات' },
    ],
    zh: [
      { key: 'all', label: '全部文章' },
      { key: 'Corporate Law', label: '公司法' },
      { key: 'Transactions', label: '并购交易' },
      { key: 'Employment', label: '劳动雇佣' },
      { key: 'Real Estate', label: '房地产法' },
    ]
  }[lang] || [
    { key: 'all', label: 'All Insights' },
    { key: 'Corporate Law', label: 'Corporate Law' },
    { key: 'Transactions', label: 'Transactions' },
    { key: 'Employment', label: 'Employment' },
    { key: 'Real Estate', label: 'Real Estate' },
  ];
  
  const filtered = activeCategory === 'all' ? insights : insights.filter(i => i.category === activeCategory);
  const featured = insights[0];

  const T = {
    en: {
      eyebrow: 'Knowledge & Analysis',
      title: 'Insights & News',
      desc: 'Expert legal analysis, regulatory updates, and thought leadership from our practitioners.',
      featuredTag: 'Featured',
      readBtn: 'Read Article',
      browseEyebrow: 'Browse',
      browseTitle: 'All Articles'
    },
    ar: {
      eyebrow: 'المعرفة والتحليل',
      title: 'المقالات والأخبار',
      desc: 'تحليلات قانونية من الخبراء، ومستجدات تنظيمية، ورؤى فكرية من ممارسينا.',
      featuredTag: 'مميز',
      readBtn: 'اقرأ المقال',
      browseEyebrow: 'تصفح',
      browseTitle: 'جميع المقالات'
    },
    zh: {
      eyebrow: '知识与分析',
      title: '见解与新闻',
      desc: '来自我们执业律师的专业法律分析、监管动态及前沿视点。',
      featuredTag: '推荐',
      readBtn: '阅读文章',
      browseEyebrow: '浏览',
      browseTitle: '全部文章'
    }
  }[lang] || {};

  const featuredCat = lang === 'zh' ? (featured.categoryZh || featured.category) : (lang === 'ar' ? (featured.categoryAr || featured.category) : featured.category);
  const featuredTitle = lang === 'zh' ? (featured.titleZh || featured.title) : (lang === 'ar' ? (featured.titleAr || featured.title) : featured.title);
  const featuredSnippet = lang === 'zh' ? (featured.snippetZh || featured.snippet) : (lang === 'ar' ? (featured.snippetAr || featured.snippet) : featured.snippet);
  const featuredDate = lang === 'zh' ? (featured.dateZh || featured.date) : (lang === 'ar' ? (featured.dateAr || featured.date) : featured.date);

  return (
    <main className="bg-[var(--background)] text-[var(--text-primary)]">
      <section className="section bg-[var(--surface)] pt-32 pb-24 border-b border-[var(--color-border)]">
        <div className="container">
          <div style={{ maxWidth: 600 }}>
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--text-primary)] mb-6">{T.title}</h1>
            <div className="divider bg-brand-gold w-12 h-[2px] mb-8"></div>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
              {T.desc}
            </p>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="section bg-[var(--background)]">
        <div className="container">
          <div className="p-8 md:p-12 border border-[var(--color-border)] bg-[var(--surface)]/60 rounded-lg grid grid-cols-1 lg:grid-cols-3 gap-8 items-center relative overflow-hidden">
            <div className="absolute -top-12 -end-12 w-48 h-48 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>
            <div className="lg:col-span-2">
              <span className="tag bg-brand-gold/15 text-brand-gold text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded mb-4 inline-block">{T.featuredTag}</span>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--text-primary)] mb-4 leading-snug">{featuredTitle}</h2>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6">{featuredSnippet}</p>
              <div className="flex items-center gap-6">
                <button className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy px-6 py-2.5 font-semibold text-xs tracking-wider uppercase">
                  {T.readBtn}
                </button>
                <span className="text-xs text-[var(--text-secondary)]">{featuredDate}</span>
              </div>
            </div>
            <div className="hidden lg:flex flex-col items-center justify-center border-s border-[var(--color-border)] ps-8 h-full">
              <span className="insight-category bg-brand-gold/10 text-brand-gold text-xs font-bold tracking-wider px-4 py-1.5 rounded">{featuredCat}</span>
              <div className="text-[var(--text-secondary)]/10 font-heading text-6xl font-bold mt-4 select-none">{lang === 'zh' ? '视点' : (lang === 'ar' ? 'تحليل' : 'Insight')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Carousel Grid */}
      <section className="section bg-[var(--surface)]">
        <div className="container">
          <div className="flex flex-wrap justify-between items-end mb-12 gap-6">
            <div>
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.browseEyebrow}</span>
              <h2 className="text-2xl font-heading font-bold text-[var(--text-primary)]">{T.browseTitle}</h2>
            </div>
            <div className="filter-tabs flex flex-wrap gap-2">
              {categories.map(c => (
                <button 
                  key={c.key} 
                  className={`filter-tab segmented-chip ${activeCategory === c.key ? 'active' : ''}`} 
                  onClick={() => setActiveCategory(c.key)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          <InsightsCarousel insights={filtered.length > 0 ? filtered : insights} lang={lang} />
        </div>
      </section>
    </main>
  );
}



