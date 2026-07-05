import React, { useState, useRef, useEffect } from 'react';
import { CSR_VIDEOS } from '@/lib/csrData';
import { CinematicVideoPlayer } from '@/components/ui/CinematicVideoPlayer';

export default function CSRShowcase({ lang, onNav }) {
  const isAr = lang === 'ar';

  const [activeVideo, setActiveVideo] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef(null);

  const featuredVideo = CSR_VIDEOS[0];

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.defaultMuted = true;
    }
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const handlePlayClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setActiveVideo(featuredVideo);
  };

  const T = {
    en: {
      eyebrow: 'CORPORATE SOCIAL RESPONSIBILITY',
      title: 'Law Beyond Litigation.\nImpact Beyond Business.',
      desc: 'Lawgical Group believes legal excellence carries a responsibility beyond commercial success. Through community initiatives, legal awareness, strategic partnerships, and pro bono efforts, we strive to create meaningful and measurable social impact across the UAE and beyond.',
      cta: 'Explore CSR'
    },
    ar: {
      eyebrow: 'المسؤولية المجتمعية للشركات',
      title: 'قانون يتجاوز التقاضي.\nأثر يتجاوز الأعمال.',
      desc: 'تؤمن مجموعة لوجيكال بأن التميز القانوني يحمل مسؤولية تتجاوز النجاح التجاري. من خلال المبادرات المجتمعية، والتوعية القانونية، والشراكات الاستراتيجية، وجهود العمل التطوعي، نسعى لخلق أثر اجتماعي هادف وملموس في جميع أنحاء الإمارات وخارجها.',
      cta: 'استكشف المسؤولية المجتمعية'
    },
    zh: {
      eyebrow: '企业社会责任',
      title: '超越诉讼的法律。\n超越商业的影响。',
      desc: 'Lawgical Group 坚信卓越的法律服务承载着超越商业成功的社会责任。通过社区倡议、法律意识普及、战略合作伙伴关系以及公益服务，我们致力于在阿联酋及更广泛的地区创造有意义且可衡量的社会影响。',
      cta: '探索企业社会责任'
    }
  }[lang] || { en: {} };

  return (
    <section className="section bg-[var(--background)] py-24 md:py-32 border-t border-[var(--color-border)] overflow-hidden">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Video */}
          <div className="w-full lg:w-7/12 relative fade-in">
            <div 
              className="premium-glow-card rounded-2xl overflow-hidden border border-[var(--color-border)] relative cursor-pointer group shadow-2xl"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onClick={handlePlayClick}
              style={{ aspectRatio: '16/9' }}
            >
              <video
                ref={videoRef}
                src={featuredVideo.path}
                preload="auto"
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
              
              <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                 <div className="w-16 h-16 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-transform duration-500 group-hover:scale-110 group-hover:bg-brand-gold group-hover:text-brand-navy group-hover:border-brand-gold shadow-[0_0_20px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_30px_rgba(197,160,89,0.3)]">
                    <span className={`text-xl ${isAr ? 'me-1' : 'ms-1'}`}>▶</span>
                 </div>
              </div>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="w-full lg:w-5/12 fade-in">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-4">
              {T.eyebrow}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-[var(--text-primary)] mb-6 whitespace-pre-line leading-tight">
              {T.title}
            </h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mb-8"></div>
            <p className="text-[var(--text-secondary)] text-sm md:text-base leading-relaxed mb-10">
              {T.desc}
            </p>
            <button 
              onClick={() => onNav('csr')}
              className="group flex items-center gap-2 text-brand-gold hover:text-white transition-colors text-sm font-semibold tracking-wider uppercase"
            >
              {T.cta} 
              <span className={`transform transition-transform group-hover:${isAr ? '-translate-x-1' : 'translate-x-1'}`}>
                {isAr ? '←' : '→'}
              </span>
            </button>
          </div>

        </div>
      </div>
      
      {activeVideo && (
        <CinematicVideoPlayer 
          video={activeVideo} 
          onClose={() => setActiveVideo(null)} 
          lang={lang}
        />
      )}
    </section>
  );
}
