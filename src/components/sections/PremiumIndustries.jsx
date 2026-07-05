import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const INDUSTRIES = [
  { name: 'Financial Services', description: 'Banks, funds & fintech' },
  { name: 'Real Estate', description: 'Developers & investors' },
  { name: 'Construction', description: 'Contractors & EPC' },
  { name: 'Energy', description: 'Oil, gas & renewables' },
  { name: 'Technology', description: 'Startups & platforms' },
  { name: 'Healthcare', description: 'Providers & life sciences' },
  { name: 'Retail & FMCG', description: 'Brands & distributors' },
  { name: 'Hospitality', description: 'Hotels & leisure' },
  { name: 'Logistics', description: 'Trade & shipping' },
  { name: 'Manufacturing', description: 'Industrial & supply' },
  { name: 'Media', description: 'Entertainment & sport' },
  { name: 'Family Offices', description: 'Wealth & succession' },
];

const INDUSTRY_DETAILS = {
  'Financial Services': 'Regulatory compliance, fintech licensing, and structured finance advisory.',
  'Real Estate': 'Joint venture drafting, contractor agreements, and construction litigation.',
  'Construction': 'EPC contract advisory, delay claims, and DIAC/ICC arbitration.',
  'Energy': 'Oil, gas, and renewables project structuring and disputes.',
  'Technology': 'IP protection, venture capital advisory, and platform terms.',
  'Healthcare': 'Life sciences regulation, provider liability, and corporate transactions.',
  'Retail & FMCG': 'Distributor agreements, brand protection, and consumer disputes.',
  'Hospitality': 'Hotel management agreements, leasing, and franchise advisory.',
  'Logistics': 'Trade shipping, maritime law, and customs advisory.',
  'Manufacturing': 'Supply chain contracts, liability disputes, and industrial leasing.',
  'Media': 'Entertainment contracts, sponsorship agreements, and IP enforcement.',
  'Family Offices': 'Wealth management structuring, trusts, and succession planning.',
};

const repeatArray = (arr, count = 5) => {
  let res = [];
  for (let i = 0; i < count; i++) {
    res = [...res, ...arr];
  }
  return res;
};

export default function PremiumIndustries({ lang }) {
  const [expandedIndustry, setExpandedIndustry] = useState(null);

  const row1 = INDUSTRIES.slice(0, 4);
  const row2 = INDUSTRIES.slice(4, 8);
  const row3 = INDUSTRIES.slice(8, 12);

  const marquee1 = repeatArray(row1);
  const marquee2 = repeatArray(row2);
  const marquee3 = repeatArray(row3);

  const T = {
    en: {
      eyebrow: 'INDUSTRIES',
      title: 'Sector Knowledge That Sharpens Every Argument',
      desc: 'Twelve industries. Deep sector fluency. We understand your business before we advise on your legal strategy. Click any card to expand inline.'
    },
    ar: {
      eyebrow: 'القطاعات',
      title: 'معرفة قطاعية تعزز كل حجة قانونية',
      desc: 'اثنا عشر قطاعاً. خبرة قطاعية عميقة. نفهم أعمالك قبل تقديم أي استراتيجية قانونية. انقر على أي بطاقة لتوسيعها.'
    },
    zh: {
      eyebrow: '行业领域',
      title: '深入行业认知，打磨每一项法律论点',
      desc: '涵盖十二大行业，深谙行业痛点。在为您制定法律战略之前，我们首先深入了解您的业务。点击卡片展开详情。'
    }
  }[lang] || { en: {} };

  return (
    <section className="section bg-[var(--surface)] text-[var(--text-primary)] overflow-hidden py-24" id="industries">
      <style>{`
        @keyframes marquee-left {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-20%, 0, 0); }
        }
        @keyframes marquee-right {
          0% { transform: translate3d(-20%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track-left, .marquee-track-right {
            animation: none !important;
            transform: none !important;
            flex-wrap: wrap;
            justify-content: center;
          }
          .marquee-container-row {
            overflow: visible !important;
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
          }
        }
        .marquee-track-left {
          display: flex;
          gap: 1.5rem;
          width: max-content;
          animation: marquee-left var(--speed, 35s) linear infinite;
          will-change: transform;
        }
        .marquee-track-right {
          display: flex;
          gap: 1.5rem;
          width: max-content;
          animation: marquee-right var(--speed, 35s) linear infinite;
          will-change: transform;
        }
        .marquee-container:hover .marquee-track-left,
        .marquee-container:hover .marquee-track-right {
          animation-play-state: paused;
        }
        .marquee-track-paused .marquee-track-left,
        .marquee-track-paused .marquee-track-right {
          animation-play-state: paused !important;
        }
        .mask-linear-edges {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
      `}</style>

      <div className="container px-0 md:px-6">
        <div className="max-w-xl mb-16 px-6 md:px-0">
          <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--text-primary)] mb-6">
            {T.title}
          </h2>
          <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
          <p className="text-[var(--text-secondary)] leading-relaxed text-sm md:text-base">
            {T.desc}
          </p>
        </div>

        <div className={`marquee-container flex flex-col gap-6 md:gap-8 ${expandedIndustry ? 'marquee-track-paused' : ''}`}>
          {/* Row 1 */}
          <div className="relative w-full overflow-hidden py-2 mask-linear-edges marquee-container-row">
            <div className="marquee-track-left" style={{ '--speed': '35s' }}>
              {marquee1.map((ind, idx) => (
                <IndustryCard
                  key={`r1-${ind.name}-${idx}`}
                  industry={ind}
                  index={(idx % 4) + 1}
                  isExpanded={expandedIndustry === ind.name}
                  onClick={() => setExpandedIndustry(expandedIndustry === ind.name ? null : ind.name)}
                />
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="relative w-full overflow-hidden py-2 mask-linear-edges marquee-container-row">
            <div className="marquee-track-left" style={{ '--speed': '35s' }}>
              {marquee2.map((ind, idx) => (
                <IndustryCard
                  key={`r2-${ind.name}-${idx}`}
                  industry={ind}
                  index={(idx % 4) + 5}
                  isExpanded={expandedIndustry === ind.name}
                  onClick={() => setExpandedIndustry(expandedIndustry === ind.name ? null : ind.name)}
                />
              ))}
            </div>
          </div>

          {/* Row 3 */}
          <div className="relative w-full overflow-hidden py-2 mask-linear-edges marquee-container-row">
            <div className="marquee-track-left" style={{ '--speed': '35s' }}>
              {marquee3.map((ind, idx) => (
                <IndustryCard
                  key={`r3-${ind.name}-${idx}`}
                  industry={ind}
                  index={(idx % 4) + 9}
                  isExpanded={expandedIndustry === ind.name}
                  onClick={() => setExpandedIndustry(expandedIndustry === ind.name ? null : ind.name)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function IndustryCard({ industry, index, isExpanded, onClick }) {
  const detailText = INDUSTRY_DETAILS[industry.name] || '';

  return (
    <motion.div
      layout
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      className={`group relative cursor-pointer select-none rounded-xl border p-6 flex flex-col justify-between transition-all duration-300 ${
        isExpanded
          ? 'w-[320px] md:w-[420px] border-brand-gold bg-[var(--color-bg-card)] shadow-xl'
          : 'w-64 md:w-80 border-[var(--color-border)] hover:border-brand-gold/50 hover:bg-[var(--background)]/50'
      }`}
    >
      <div>
        <div className="flex justify-between items-start mb-6">
          <span className="font-heading text-xs text-brand-gold font-bold opacity-80">
            {String(index).padStart(2, '0')}
          </span>
          <div className="rounded-full bg-[var(--color-border)] p-1 text-[var(--text-secondary)] transition-colors duration-300 hover:text-brand-gold">
            {isExpanded ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            )}
          </div>
        </div>

        <h4 className="font-heading text-lg font-bold text-[var(--text-primary)] transition-colors group-hover:text-brand-gold">
          {industry.name}
        </h4>

        <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
          {industry.description}
        </p>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="mt-4 pt-4 border-t border-[var(--color-border)] text-xs text-[var(--text-primary)] leading-relaxed bg-[var(--background)]/30 p-4 rounded-lg">
                <p className="font-bold text-brand-gold mb-1 uppercase tracking-wider" style={{ fontSize: '10px' }}>Key Focus Matters</p>
                {detailText}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className={`absolute bottom-0 start-0 end-0 h-[2px] bg-brand-gold transition-transform duration-300 origin-left ${
        isExpanded ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
      }`} />
    </motion.div>
  );
}
