import React from 'react';
import { CLIENT_UNIVERSE } from '@/lib/clientData';

export default function CorporatePartnerEcosystem({ lang }) {
  const isAr = lang === 'ar';
  const isZh = lang === 'zh';

  const T = {
    en: {
      label: 'Client Network',
      title: 'Corporate Partner Ecosystem',
    },
    ar: {
      label: 'شبكة العملاء',
      title: 'منظومة الشركاء المؤسسيين',
    },
    zh: {
      label: '客户网络',
      title: '企业合作伙伴生态系统',
    }
  }[lang] || {};

  // To ensure a seamless infinite scroll, we duplicate the array.
  // 25 logos is a good length, so doubling it ensures it fills even ultrawide screens.
  const marqueeItems = [...CLIENT_UNIVERSE, ...CLIENT_UNIVERSE];

  return (
    <section className="section bg-[var(--background)] py-20 overflow-hidden relative">
      <div className="container mb-12">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">
            {T.label}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--text-primary)]">
            {T.title}
          </h2>
          <div className="divider bg-[var(--color-border)] w-16 h-[1px] mx-auto mt-6"></div>
        </div>
      </div>

      {/* Luxury Logo Ribbon */}
      <div className="relative w-full overflow-hidden py-4 mask-linear-edges">
        <div 
          className="flex whitespace-nowrap will-change-transform"
          style={{ 
            animation: 'marqueeLeft 60s linear infinite',
            width: 'max-content'
          }}
        >
          {marqueeItems.map((client, idx) => (
            <div 
              key={`partner-${client.id}-${idx}`}
              className="inline-block mx-4 group"
            >
              <div 
                className="w-48 h-24 rounded-lg flex items-center justify-center p-6 transition-all duration-300
                           bg-[var(--surface)]/50 backdrop-blur-sm border border-[var(--color-border)]
                           hover:bg-[var(--surface)] hover:border-brand-gold/30 hover:shadow-[0_0_15px_rgba(212,175,55,0.05)]
                           hover:-translate-y-1 relative overflow-hidden"
              >
                {/* Subtle glass reflection effect (static) */}
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none"></div>

                <img 
                  src={client.path} 
                  alt={client.name}
                  loading="lazy"
                  className="max-w-full max-h-full object-contain filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .mask-linear-edges {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
        @keyframes marqueeLeft {
          from {
            transform: translateX(0%);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
