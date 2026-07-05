import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { CLIENT_STORIES_VIDEOS } from '@/lib/clientData';
import { CinematicVideoPlayer } from '@/components/ui/CinematicVideoPlayer';

export default function ClientStories({ lang }) {
  const isAr = lang === 'ar';
  const isZh = lang === 'zh';

  const [activeVideo, setActiveVideo] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef(null);

  const featuredVideo = CLIENT_STORIES_VIDEOS.find(v => v.featured) || CLIENT_STORIES_VIDEOS[0];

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
      // Freeze on current frame, don't reset to 0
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
      label: 'Client Stories',
      title: 'Real Work.\nReal Results.',
      desc: 'Watch how our clients navigated complex legal challenges with Lawgical Group as their counsel.',
      cta: 'See all client stories',
      playReel: 'Play Featured Story',
      client: 'Featured Client'
    },
    ar: {
      label: 'قصص العملاء',
      title: 'عمل حقيقي.\nنتائج حقيقية.',
      desc: 'شاهد كيف تغلب عملاؤنا على التحديات القانونية المعقدة بفضل استشارات تحالف لاوجيكال.',
      cta: 'شاهد جميع قصص العملاء',
      playReel: 'تشغيل القصة المميزة',
      client: 'العميل المميز'
    },
    zh: {
      label: '客户案例',
      title: '真实案例。\n卓越成果。',
      desc: '观看我们的客户在 Lawgical 集团的护航下，如何成功应对复杂的法律挑战。',
      cta: '查看所有客户案例',
      playReel: '播放精选案例',
      client: '精选客户'
    }
  }[lang] || {};

  return (
    <section className="section bg-[var(--background)] py-24 md:py-32 border-t border-[var(--color-border)] overflow-hidden">
      <div className="container">
        {/* Two-column structural layout */}
        <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Premium Cinematic Video Card */}
          <div className="w-full lg:w-7/12 relative">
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
              
              {/* Subtle dark gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10"></div>
              
              {/* Play Button Overlay */}
              <div 
                className="absolute inset-0 flex items-center justify-center z-20 transition-opacity duration-500"
                style={{ opacity: isHovered ? 0 : 1 }}
              >
                <div className="w-20 h-20 rounded-full bg-black/40 border border-[var(--color-border)] backdrop-blur-md flex items-center justify-center shadow-2xl transform transition-transform duration-500 group-hover:scale-110 group-hover:bg-brand-gold group-hover:text-black text-white">
                  <svg className="w-8 h-8 ms-1" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* Video Info overlay at bottom */}
              <div className="absolute bottom-0 start-0 w-full p-8 z-30 transition-transform duration-500 transform translate-y-2 group-hover:translate-y-0">
                <span className="text-xs font-body font-bold text-brand-gold uppercase tracking-widest block mb-2">
                  {T.client}
                </span>
                <h3 className="text-2xl font-heading font-bold text-white mb-2 shadow-sm">
                  {isZh ? featuredVideo.titleZh : featuredVideo.title}
                </h3>
                <p className="text-sm text-white/70 max-w-lg line-clamp-2">
                  {isAr ? featuredVideo.summaryAr : (isZh ? featuredVideo.summaryZh : featuredVideo.summary)}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Information Panel */}
          <div className="w-full lg:w-5/12 space-y-6">
            <div>
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-4">
                {T.label}
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-[var(--text-primary)] leading-tight whitespace-pre-line">
                {T.title}
              </h2>
            </div>
            
            <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
            
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-md">
              {T.desc}
            </p>

            <div className="pt-6">
              <Link 
                href="/clients"
                className="inline-flex items-center gap-2 group text-brand-gold font-body font-bold uppercase tracking-wider text-sm transition-colors hover:text-white"
              >
                {T.cta}
                <span className="transform transition-transform duration-300 group-hover:translate-x-2">
                  {isAr ? '←' : '→'}
                </span>
              </Link>
            </div>
          </div>

        </div>
      </div>

      {activeVideo && (
        <CinematicVideoPlayer 
          video={activeVideo} 
          onClose={() => setActiveVideo(null)} 
          relatedVideos={CLIENT_STORIES_VIDEOS.filter(v => v.id !== activeVideo.id)}
          onPlayVideo={setActiveVideo}
        />
      )}
    </section>
  );
}
