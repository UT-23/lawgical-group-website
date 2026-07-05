import React, { useState, useEffect, useRef } from 'react';
// Careers + Contact pages (with segmented chips and expanding panels)
// Exports: CareersPage, ContactPage, ClientsPage, CSRPage, LLAPage

const CLIENT_STORIES_VIDEOS = [
  {
    id: 'c1',
    title: 'B2B Debt Recovery Operations',
    titleZh: 'B2B 债务催收与回笼业务',
    filename: 'Collection_Video-1.mp4',
    path: '/videos/testimonials/collection-video.mp4',
    client: 'Nikhat Badami',
    role: 'Finance Director',
    roleZh: '财务总监',
    summary: 'A detailed overview of B2B collections, legal pre-litigation recovery, and attachment proceedings in Dubai Civil Courts.',
    summaryAr: 'نظرة شاملة حول تحصيل الديون التجارية، والإجراءات القانونية السابقة للتقاضي، وأوامر الحجز في محاكم دبي المدنية.',
    summaryZh: '详细介绍 B2B 账款催收、法律诉前清收以及迪拜民事法院的执行扣押程序。',
    duration: '0:45'
  },
  {
    id: 'c2',
    title: 'Commercial Advisory & Structuring',
    titleZh: '商业咨询与公司架构重组',
    filename: 'Jalpa_Testimonial.mp4',
    path: '/videos/testimonials/jalpa.mp4',
    client: 'N H',
    role: 'Corporate Client',
    roleZh: '企业客户',
    summary: 'Advising on complex regulatory frameworks, corporate restructurings, and shareholder alliances in the UAE mainland and freezones.',
    summaryAr: 'تقديم الاستشارات القانونية حول الأطر التنظيمية المعقدة، وإعادة هيكلة الشركات، وتحالفات المساهمين في دبي والمناطق الحرة.',
    summaryZh: '就阿联酋本土和免税区内复杂的监管框架、公司重组及股东联盟提供法律咨询。',
    duration: '0:52'
  },
  {
    id: 'c3',
    title: 'DIAC Arbitration Proceedings',
    titleZh: 'DIAC 仲裁代理程序',
    filename: 'Mostafa_Testimonial.mp4',
    path: '/videos/testimonials/mostafa.mp4',
    client: 'Menka Pokhriyal',
    role: 'Business Owner',
    roleZh: '企业主',
    summary: 'Representing commercial enterprise interests in high-stakes arbitration hearings under DIAC and ICC rules.',
    summaryAr: 'تمثيل مصالح الشركات التجارية في جلسات التحكيم الكبرى بموجب قواعد مركز دبي للتحكيم الدولي وغرفة التجارة الدولية.',
    summaryZh: '代表商业企业利益参与符合 DIAC 及 ICC 规则的高额仲裁听证会。',
    duration: '1:14'
  },
  {
    id: 'c4',
    title: 'Real Estate & Rental Portfolio Litigation',
    titleZh: '房地产与租赁业务组合诉讼',
    filename: 'Shadhad_testimonial.mp4',
    path: '/videos/testimonials/shadhad.mp4',
    client: 'Neela Menon',
    role: 'Property Management Partner',
    roleZh: '资产管理合伙人',
    summary: 'Securing landlord and developer property interests through litigation, rental dispute settlements, and DIFC courts.',
    summaryAr: 'تأمين المصالح العقارية للملاك والمطورين من خلال التقاضي، وتسوية المنازعات الإيجارية، ومحاكم مركز دبي المالي العالمي.',
    summaryZh: '通过诉讼、租赁争议调解及 DIFC 法院程序维护业主与开发商的资产权益。',
    duration: '1:02'
  },
  {
    id: 'c5',
    title: 'Private Client Legal Counsel',
    titleZh: '私人客户法律顾问服务',
    filename: 'Srinivas_Singh.mp4',
    path: '/videos/testimonials/srinivas-singh.mp4',
    client: 'Movina Singh',
    role: 'Private Client',
    roleZh: '私人客户',
    summary: 'Providing sensitive, personalized legal counsel and navigating medical negligence and clinical compensation claims.',
    summaryAr: 'تقديم المشورة القانونية الشخصية الحساسة ومتابعة مطالبات التعويض الطبي والنزاعات المدنية للأفراد.',
    summaryZh: '提供妥贴且个性化的法律咨询，应对医疗疏失指控及临床赔偿请求。',
    duration: '1:28'
  }
];

const CSR_VIDEOS = [
  {
    id: 'csr1',
    title: 'World Gratitude Day Event',
    titleZh: '世界感恩日盛典',
    filename: 'World Gratitude Day.mov',
    path: '/videos/csr/world-gratitude-day.mov',
    category: 'philanthropy',
    summary: 'Mobilizing employee volunteer teams to support local community centers and UAE family care foundations.',
    summaryAr: 'تعبئة فرق التطوع من موظفينا لدعم مراكز المجتمع المحلي ومؤسسات رعاية الأسرة في دولة الإمارات.',
    summaryZh: '组织员工志愿者团队支持本地社区中心和阿联酋家庭关怀基金会。'
  },
  {
    id: 'csr2',
    title: 'Breast Cancer Awareness Drive',
    titleZh: '乳腺癌防治公益讲座',
    filename: 'Breast-Cancer-Awareness.mov',
    path: '/videos/csr/breast-cancer-awareness.mov',
    category: 'philanthropy',
    summary: 'Sponsoring medical check-ups, awareness workshops, and community support networks across Dubai.',
    summaryAr: 'رعاية الفحوصات الطبية، وورش عمل التوعية، وشبكات الدعم المجتمعي للمرأة في مختلف أنحاء دبي.',
    summaryZh: '在迪拜赞助体检、防癌科普讲座及社区支持网络。'
  },
  {
    id: 'csr3',
    title: 'Workplace Well-being & Stress Awareness',
    titleZh: '职场身心健康与心理减压',
    filename: 'International Stress Awareness Day-UK-Horizontal.mp4',
    path: '/videos/csr/stress-awareness.mp4',
    category: 'sustainability',
    summary: 'Implementing eco-friendly workflows and stress management seminars to foster clean workplace conditions.',
    summaryAr: 'تطبيق بيئات عمل خالية من المعاملات الورقية وندوات التثقيف النفسي للموظفين لتعزيز التنمية المستدامة.',
    summaryZh: '推广绿色环保工作流并举办减压管理讲座，营造健康洁净的工作环境。'
  },
  {
    id: 'csr4',
    title: 'International Day of Education Support',
    titleZh: '国际教育日支持计划',
    filename: 'Website-International-Day-of-Education.mp4',
    path: '/videos/csr/education-day.mp4',
    category: 'empowerment',
    summary: 'Funding academic legal scholarships and providing free legal literacy books for local Emirati schools.',
    summaryAr: 'تمويل المنح الدراسية الأكاديمية القانونية وتوفير كتب التثقيف القانوني المجانية لطلاب المدارس المحلية.',
    summaryZh: '资助法学学术奖学金，并向阿联酋本地学校赠送免费法律知识丛书。'
  },
  {
    id: 'csr5',
    title: 'UN Social Goals Alliance',
    titleZh: '联合国社会目标联盟倡议',
    filename: 'UN-Post-1.mov',
    path: '/videos/csr/un-post.mov',
    category: 'empowerment',
    summary: 'Aligning corporate policies with UN sustainability benchmarks and offering pro-bono counsel for small business owners.',
    summaryAr: 'مواءمة السياسات المؤسسية مع معايير الاستدامة للأمم المتحدة وتقديم استشارات قانونية مجانية لأصحاب المشاريع الصغيرة.',
    summaryZh: '使公司政策与联合国可持续发展指标保持一致，并为小微企业主提供公益法律咨询。'
  }
];

const LOGO_ROW1 = [
  { id: 'first-flight', name: 'First Flight', path: '/images/logos/clients/first-flight.png' },
  { id: 'sika', name: 'SIKA', path: '/images/logos/clients/sika.png' },
  { id: 'fleurs', name: 'Fleurs', path: '/images/logos/clients/fleurs.png' },
  { id: 'aims', name: 'AIMS', path: '/images/logos/clients/aims.png' },
  { id: 'union-coop', name: 'Union Coop', path: '/images/logos/clients/union-coop.png' },
  { id: 'saveto', name: 'Saveto', path: '/images/logos/clients/saveto.png' },
  { id: 'danube', name: 'Danube', path: '/images/logos/clients/danube.png' },
  { id: 'sibca', name: 'SIBCA', path: '/images/logos/clients/sibca.png' },
  { id: 'britannia', name: 'Britannia', path: '/images/logos/clients/britannia.png' }
];

const LOGO_ROW2 = [
  { id: 'transwill', name: 'Transwill', path: '/images/logos/clients/transwill.png' },
  { id: 'aipl-tapes', name: 'AIPL Tapes Industry', path: '/images/logos/clients/aipl.png' },
  { id: 'konecranes', name: 'Konecranes', path: '/images/logos/clients/konecranes.png' },
  { id: 'pidilite', name: 'Pidilite', path: '/images/logos/clients/pidilite.png' },
  { id: 'nova', name: 'Nova Systems Engineering', path: '/images/logos/clients/nova.png' },
  { id: 'al-seeb', name: 'Al Seeb Real Estate', path: '/images/logos/clients/al-seeb.png' },
  { id: 'c1-water', name: 'C1 Water Systems', path: '/images/logos/clients/c1-water.png' },
  { id: 'ecs', name: 'ECS Global Wire & Cable', path: '/images/logos/clients/ecs.png' }
];

const LOGO_ROW3 = [
  { id: 'chestertons', name: 'Chestertons', path: '/images/logos/clients/chestertons.png' },
  { id: 'christies', name: 'Christie’s International Real Estate', path: '/images/logos/clients/christies.png' },
  { id: 'link-middle-east', name: 'Link Middle East', path: '/images/logos/clients/link-middle-east.png' },
  { id: 'seg', name: 'SEG (Safety Electrical)', path: '/images/logos/clients/seg.png' },
  { id: 'falcon-group', name: 'Falcon Group', path: '/images/logos/clients/falcon-group.png' },
  { id: 'johnson-arabia', name: 'Johnson Arabia', path: '/images/logos/clients/johnson-arabia.png' },
  { id: 'culligan', name: 'Culligan Water', path: '/images/logos/clients/culligan.png' },
  { id: 'beehive', name: 'Beehive', path: '/images/logos/clients/beehive.png' }
];

const CLIENT_UNIVERSE = [
  { id: 'first-flight', name: 'First Flight', catEn: 'Logistics', catAr: 'الخدمات اللوجستية', path: '/images/logos/clients/first-flight.png' },
  { id: 'sika', name: 'SIKA', catEn: 'Construction Materials', catAr: 'مواد البناء', path: '/images/logos/clients/sika.png' },
  { id: 'fleurs', name: 'Fleurs', catEn: 'Consumer Goods', catAr: 'السلع الاستهلاكية', path: '/images/logos/clients/fleurs.png' },
  { id: 'aims', name: 'AIMS', catEn: 'Education Services', catAr: 'الخدمات التعليمية', path: '/images/logos/clients/aims.png' },
  { id: 'union-coop', name: 'Union Coop', catEn: 'Retail & Consumer', catAr: 'التجزئة والاستهلاك', path: '/images/logos/clients/union-coop.png' },
  { id: 'saveto', name: 'Saveto', catEn: 'Construction & Materials', catAr: 'البناء والمواد', path: '/images/logos/clients/saveto.png' },
  { id: 'danube', name: 'Danube', catEn: 'Logistics & Trade', catAr: 'الخدمات اللوجستية والتجارة', path: '/images/logos/clients/danube.png' },
  { id: 'sibca', name: 'SIBCA', catEn: 'Construction & Systems', catAr: 'البناء والأنظمة', path: '/images/logos/clients/sibca.png' },
  { id: 'britannia', name: 'Britannia', catEn: 'FMCG Foods', catAr: 'الأغذية الاستهلاكية', path: '/images/logos/clients/britannia.png' },
  { id: 'transwill', name: 'Transwill', catEn: 'Logistics & Supply', catAr: 'الخدمات اللوجستية والإمداد', path: '/images/logos/clients/transwill.png' },
  { id: 'aipl-tapes', name: 'AIPL Tapes Industry', catEn: 'Manufacturing', catAr: 'التصنيع والإنتاج', path: '/images/logos/clients/aipl.png' },
  { id: 'konecranes', name: 'Konecranes', catEn: 'Industrial Cranes', catAr: 'الرافعات الصناعية', path: '/images/logos/clients/konecranes.png' },
  { id: 'pidilite', name: 'Pidilite', catEn: 'Manufacturing & Adhesives', catAr: 'التصنيع والمواد اللاصقة', path: '/images/logos/clients/pidilite.png' },
  { id: 'nova', name: 'Nova Systems Engineering', catEn: 'Engineering Services', catAr: 'الخدمات الهندسية', path: '/images/logos/clients/nova.png' },
  { id: 'al-seeb', name: 'Al Seeb Real Estate', catEn: 'Real Estate Development', catAr: 'التطوير العقاري', path: '/images/logos/clients/al-seeb.png' },
  { id: 'c1-water', name: 'C1 Water Systems', catEn: 'Utilities & Water', catAr: 'المياه والمرافق', path: '/images/logos/clients/c1-water.png' },
  { id: 'ecs', name: 'ECS Global Wire & Cable', catEn: 'Industrial Manufacturing', catAr: 'التصنيع الصناعي', path: '/images/logos/clients/ecs.png' },
  { id: 'chestertons', name: 'Chestertons', catEn: 'Real Estate Agency', catAr: 'الخدمات العقارية', path: '/images/logos/clients/chestertons.png' },
  { id: 'christies', name: 'Christie’s International Real Estate', catEn: 'Luxury Brokerage', catAr: 'العقارات الفاخرة', path: '/images/logos/clients/christies.png' },
  { id: 'link-middle-east', name: 'Link Middle East', catEn: 'Manufacturing & Steel', catAr: 'تصنيع الحديد والصلب', path: '/images/logos/clients/link-middle-east.png' },
  { id: 'seg', name: 'SEG (Safety Electrical)', catEn: 'Engineering & Electrical', catAr: 'الهندسة الكهربائية والأسلاك', path: '/images/logos/clients/seg.png' },
  { id: 'falcon-group', name: 'Falcon Group', catEn: 'Logistics Services', catAr: 'خدمات الدعم اللوجستي', path: '/images/logos/clients/falcon-group.png' },
  { id: 'johnson-arabia', name: 'Johnson Arabia', catEn: 'Logistics & Equipment', catAr: 'تأجير المعدات واللوجستيات', path: '/images/logos/clients/johnson-arabia.png' },
  { id: 'culligan', name: 'Culligan Water', catEn: 'Utilities & Treatment', catAr: 'معالجة المياه والمرافق', path: '/images/logos/clients/culligan.png' },
  { id: 'beehive', name: 'Beehive', catEn: 'Fintech Financing', catAr: 'التمويل الرقمي المشترك', path: '/images/logos/clients/beehive.png' }
];

function InlineVideoCard({ cardId, video, playingCardId, setPlayingCardId, className, isLarge = false, lang }) {
  const isPlaying = playingCardId === cardId;
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const isAr = lang === 'ar';
  const isZh = lang === 'zh';

  useEffect(() => {
    const player = videoRef.current;
    if (!player) return;

    if (isPlaying) {
      player.muted = false;
      player.controls = true;
      player.loop = false;
      player.currentTime = 0; // Play from beginning
      player.play().catch(() => {});
    } else {
      player.controls = false;
      player.muted = true;
      player.loop = true;
      player.pause();
      player.currentTime = 0.5; // Reset to preview thumbnail frame
    }
  }, [isPlaying]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    const player = videoRef.current;
    if (!isPlaying && player) {
      player.muted = true;
      player.loop = true;
      player.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const player = videoRef.current;
    if (!isPlaying && player) {
      player.pause();
      player.currentTime = 0.5;
    }
  };

  const handlePlayClick = (e) => {
    e.stopPropagation();
    setPlayingCardId(isPlaying ? null : cardId);
  };

  return (
    <div 
      key={cardId}
      className={`mosaic-card premium-glow-card video-card-glow-border bg-[var(--color-bg-card)] border-[var(--color-border)] text-[var(--color-text)] ${className} ${isPlaying ? 'playing' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handlePlayClick}
      style={{ cursor: 'pointer' }}
    >
      <div className="mosaic-card-media relative overflow-hidden" style={{ aspectRatio: isLarge ? '16/10' : '16/11' }}>
        <video 
          key={`video-${video.id}-${cardId}`}
          ref={videoRef}
          src={video.path}
          poster={video.thumbnail || video.poster || ""}
          preload="metadata"
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center z-20"
          onClick={(e) => {
            if (isPlaying) {
              e.stopPropagation(); // Let browser default controls handle play/pause clicks
            }
          }}
        />

        {/* Play Icon overlay */}
        <div 
          className="video-thumbnail-overlay absolute inset-0 bg-black/40 flex items-center justify-center z-25"
          style={{ 
            opacity: isPlaying ? 0 : 1, 
            pointerEvents: isPlaying ? 'none' : 'auto',
            transition: 'opacity 0.2s ease'
          }}
        >
          <div className="play-btn-circle transform scale-90">
            <svg className="play-icon-svg w-4 h-4 text-brand-gold" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </div>
        </div>
        
        {/* Duration badge */}
        <div 
          className="absolute bottom-3 end-3 bg-black/70 border border-[var(--color-border)] text-brand-gold text-[9px] font-bold px-1.5 py-0.5 rounded tracking-wider z-25"
          style={{ 
            opacity: isPlaying ? 0 : 1, 
            transition: 'opacity 0.2s ease'
          }}
        >
          {video.duration || '0:45'}
        </div>
      </div>

      <div className="mosaic-card-info p-5 flex-1 flex flex-col justify-between z-30">
        <div>
          <span className="text-[9px] font-body font-bold text-brand-gold uppercase tracking-wider block mb-1">
            {video.client || 'Client Story'}
          </span>
          <h3 className="text-base font-heading font-bold text-[var(--color-text)] mb-2">{video.title}</h3>
          {isLarge && (
            <p 
              className="text-xs text-[var(--color-text-muted)] leading-relaxed mt-2"
              style={{
                opacity: isPlaying ? 0.3 : 1,
                transition: 'opacity 0.2s ease'
              }}
            >
              {isAr ? video.summaryAr : video.summary}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function AnimatedCounter({ endValue, duration = 1200 }) {
  const [count, setCount] = useState(0);
  const [hasRun, setHasRun] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasRun) {
        setHasRun(true);
        const end = parseInt(endValue.replace(/[^0-9]/g, ''), 10);
        if (isNaN(end)) return;
        const startTime = performance.now();
        
        const animate = (timestamp) => {
          const elapsed = timestamp - startTime;
          const progress = Math.min(elapsed / duration, 1);
          
          // Easing out quadratic
          const easeProgress = progress * (2 - progress);
          const currentVal = Math.floor(easeProgress * end);
          
          setCount(currentVal);
          
          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            setCount(end);
          }
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.1 });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [endValue, duration, hasRun]);

  const nonNumeric = endValue.replace(/[0-9]/g, '');

  return (
    <span ref={ref}>
      {count}
      {nonNumeric}
    </span>
  );
}

function VideoThumbnail({ src, onClick }) {
  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.muted = true; videoRef.current.defaultMuted = true; videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div 
      className="video-thumbnail-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <video ref={videoRef} src={`${src}#t=0.5`} preload="metadata" loop muted playsInline className="video-thumbnail-media" ref={(el) => { videoRef.current = el; if(el) { el.defaultMuted=true; el.muted=true; } }}
      />
      <div className="video-thumbnail-overlay">
        <div className="play-btn-circle">
          <svg className="play-icon-svg" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function CinematicVideoPlayer({ video, onClose, relatedVideos = [], onPlayVideo }) {
  if (!video) return null;

  return (
    <div className="video-modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="video-modal-container">
        <button 
          className="absolute top-4 end-4 z-50 w-8 h-8 rounded-full bg-black/60 border border-[var(--color-border)] text-white flex items-center justify-center hover:bg-brand-gold hover:text-black transition-colors"
          onClick={onClose}
          aria-label="Close video player"
        >
          ✕
        </button>

        <div className="video-modal-player-wrap">
          <video 
            src={video.path} 
            controls 
            autoPlay 
            className="w-full h-full object-contain"
          />
        </div>

        <div className="p-6 bg-[var(--surface)] text-[var(--text-primary)]">
          <span className="text-[10px] font-body font-bold text-brand-gold uppercase tracking-wider block mb-1">
            {video.client ? 'Client Story' : 'CSR Initiative'}
          </span>
          <h3 className="text-xl font-heading font-bold mb-2">{video.title}</h3>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
            {video.summary}
          </p>

          {relatedVideos.length > 0 && (
            <div className="border-t border-[var(--color-border)] pt-4">
              <span className="text-[9px] font-body font-bold text-brand-gold uppercase tracking-widest block mb-3">Related Video Stories</span>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {relatedVideos.slice(0, 4).map(rv => (
                  <div 
                    key={rv.id} 
                    className="group cursor-pointer bg-[var(--background)]/60 border border-[var(--color-border)] p-3 rounded hover:border-brand-gold transition-all"
                    onClick={() => onPlayVideo(rv)}
                  >
                    <div className="text-[10px] font-heading font-bold text-[var(--text-primary)] truncate group-hover:text-brand-gold transition-colors">{rv.title}</div>
                    <div className="text-[8px] text-[var(--text-secondary)] uppercase mt-1">{rv.client || 'CSR Case'}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PageScrollTracker({ sections, lang }) {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const isAr = lang === 'ar';
  const isZh = lang === 'zh';

  return (
    <div className="page-scroll-tracker">
      {sections.map(s => {
        const isActive = activeSection === s.id;
        return (
          <div 
            key={s.id} 
            className={`tracker-node-item ${isActive ? 'active' : ''}`}
            onClick={() => {
              const el = document.getElementById(s.id);
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            <div className="tracker-dot"></div>
            <span className="tracker-label">
              {isAr ? s.labelAr : s.labelEn}
            </span>
          </div>
        );
      })}
    </div>
  );
}

const OFFICES = [
  { 
    name: "Dubai HQ", 
    city: "Dubai, UAE",
    address: "Bay Square 2, Level 8, Business Bay, Dubai, UAE", 
    phone: "+971 4 XXX XXXX", 
    email: "info@lawgicalgroup.com",
    hours: "Mon – Fri: 9:00 AM – 6:00 PM\nSat: 9:00 AM – 1:00 PM",
    img: "/images/insights/corporate_law.png"
  },
  { 
    name: "Abu Dhabi", 
    city: "Abu Dhabi, UAE",
    address: "Al Sila Tower, Level 24, ADGM Square, Al Maryah Island, Abu Dhabi, UAE", 
    phone: "+971 2 XXX XXXX", 
    email: "abudhabi@lawgicalgroup.com",
    hours: "Mon – Fri: 9:00 AM – 6:00 PM",
    img: "/images/insights/transactions.png"
  },
  { 
    name: "Riyadh", 
    city: "Riyadh, KSA",
    address: "King Abdullah Financial District (KAFD), Riyadh, Saudi Arabia", 
    phone: "+966 11 XXX XXXX", 
    email: "riyadh@lawgicalgroup.com",
    hours: "Sun – Thu: 9:00 AM – 6:00 PM",
    img: "/images/insights/real_estate.png"
  }
];

function OfficeAccordion() {
  const [expanded, setExpanded] = useState(0);

  return (
    <div className="flex flex-col md:flex-row min-h-[400px] md:h-[350px] gap-4 mt-8 w-full">
      {OFFICES.map((office, idx) => {
        const isExpanded = expanded === idx;
        return (
          <div
            key={office.name}
            className={`relative flex flex-col overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--surface)] transition-all duration-500 ease-in-out cursor-pointer ${isExpanded ? 'flex-[4]' : 'flex-[1]'}`}
            onMouseEnter={() => setExpanded(idx)}
            onClick={() => setExpanded(idx)}
            role="button"
            aria-expanded={isExpanded}
            aria-label={`View ${office.name} office`}
          >
            {/* Background image */}
            <img src={office.img} alt={office.name} className="absolute inset-0 w-full h-full object-cover opacity-15 group-hover:opacity-25 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-navy/95 to-transparent"></div>
            
            {/* Content */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
              {/* Header */}
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-body font-bold text-brand-gold uppercase tracking-widest block">{office.city}</span>
                  <h3 className="text-lg font-heading font-bold text-[var(--text-primary)] mt-1">{office.name}</h3>
                </div>
                {!isExpanded && (
                  <span className="text-brand-gold text-sm ms-2">📍</span>
                )}
              </div>

              {/* Expanded details */}
              {isExpanded ? (
                <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 border-t border-[var(--color-border)] pt-4 text-xs text-[var(--text-secondary)]">
                    <div className="flex flex-col gap-4">
                      <div>
                        <span className="font-bold text-brand-gold uppercase text-[9px] tracking-wider block mb-1">Address</span>
                        <p className="text-[var(--text-primary)] leading-relaxed">{office.address}</p>
                      </div>
                      <div>
                        <span className="font-bold text-brand-gold uppercase text-[9px] tracking-wider block mb-1">Contact Details</span>
                        <p className="text-[var(--text-primary)]">📞 {office.phone}</p>
                        <p className="text-[var(--text-primary)]">✉ {office.email}</p>
                      </div>
                    </div>
                    <div className="flex flex-col justify-between">
                      <div>
                        <span className="font-bold text-brand-gold uppercase text-[9px] tracking-wider block mb-1">Office Hours</span>
                        <p className="text-[var(--text-primary)] leading-relaxed" style={{ whiteSpace: 'pre-line' }}>{office.hours}</p>
                      </div>
                      <a href="#" className="inline-block mt-4 text-brand-gold font-body font-bold uppercase tracking-wider hover:translate-x-1 transition-transform">
                        View on Google Maps →
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="hidden md:block select-none pointer-events-none opacity-25">
                  <span className="text-[9px] uppercase tracking-widest text-[var(--text-secondary)] font-bold transform -rotate-90 origin-left block whitespace-nowrap mt-4 ps-4">Expand Details</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function CareersPage({ onNav, lang = 'en' }) {
  const isAr = lang === 'ar';
  const isZh = lang === 'zh';

  const benefits = [
    {
      title: isZh ? '专业成长' : (isAr ? 'التطوير المهني' : 'Professional Development'),
      desc: isZh ? '提供年度培训预算，参加行业领先法务会议，以及资深合伙人提供的结构化导师指导计划。' : (isAr ? 'ميزانية تدريب سنوية، وحضور المؤتمرات القانونية الرائدة، وبرنامج إرشاد وتوجيه منظم من قبل الشركاء الكبار.' : 'Annual training budget, access to leading legal conferences, and a structured mentorship programme from senior partners.')
    },
    {
      title: isZh ? '竞争力的薪酬福利' : (isAr ? 'رواتب ومزايا تنافسية' : 'Competitive Compensation'),
      desc: isZh ? '提供行业领先 the 薪酬水平、绩效奖金以及为您和您的家庭定制的全方位健康福利。' : (isAr ? 'رواتب رائدة في السوق، ومكافآت أداء، ومزايا صحية شاملة لك ولعائلتك.' : 'Market-leading salaries, performance bonuses, and comprehensive health and wellness benefits for you and your family.')
    },
    {
      title: isZh ? '全球视野与舞台' : (isAr ? 'العمل على الساحة العالمية' : 'Global Exposure'),
      desc: isZh ? '与国际顶尖律所和全球客户并肩协作，参与各类跨境交易和跨司法管辖区的重要法务。' : (isAr ? 'العمل على صفقات عابرة للحدود وقضايا متعددة الاختصاصات القضائية جنباً إلى جنب مع كبرى الشركات والعملاء الدوليين.' : 'Work on cross-border transactions and multi-jurisdictional matters alongside leading international firms and clients.')
    },
  ];

  const testimonials = [
    {
      quote: isZh ? "加入 Lawgical 是我做过的最佳职业决定。这里的工作质量极其出色，团队发自内心地支持你的个人成长。" : (isAr ? "كان انضمامي إلى لوجيكال أفضل قرار مهني اتخذته. جودة العمل استثنائية والنهج العام يستثمر حقاً في نمو الفرد." : "Joining Lawgical was the best professional decision I've made. The quality of work is exceptional and the team genuinely invests in your growth."),
      name: isZh ? "资深协理律师" : (isAr ? "محامٍ مشارك أول" : "Senior Associate"),
      dept: isZh ? "公司法与并购重组部" : (isAr ? "فريق الشركات والدمج والاستحواذ" : "Corporate & M&A Team")
    },
    {
      quote: isZh ? "让 Lawgical 脱颖而出的是企业文化。从入职第一天起，你就被充分信任并赋予真正的业务责任 —— 而非仅是行政事务。" : (isAr ? "ما يميز لوجيكال هو الثقافة والبيئة العامة. تحظى بالثقة والمسؤولية الكاملة منذ اليوم الأول — وليس مجرد المهام الإدارية." : "What sets Lawgical apart is the culture. You're trusted from day one and given real responsibility — not just administrative tasks."),
      name: isZh ? "协理律师" : (isAr ? "محامٍ مشارك" : "Associate"),
      dept: isZh ? "商业诉讼部" : (isAr ? "فريق التقاضي التجاري" : "Commercial Litigation Team")
    },
  ];

  const openings = [
    { 
      id: 1, 
      title: isZh ? '公司法事务协理律师' : (isAr ? 'محامٍ مشارك - قانون الشركات' : 'Corporate Associate'), 
      level: isZh ? '2-5年 PQE 执业经验' : (isAr ? '2-5 سنوات خبرة بعد التأهيل' : '2–5 Years PQE'), 
      dept: isZh ? '公司与商业法' : (isAr ? 'الشركات والتجارة' : 'Corporate & Commercial'), 
      location: isZh ? '迪拜' : (isAr ? 'دبي' : 'Dubai'), 
      type: isZh ? '全职' : (isAr ? 'دوام كامل' : 'Full-time') 
    },
    { 
      id: 2, 
      title: isZh ? '诉讼律师助理 / 辅助法务' : (isAr ? 'مساعد قانوني - تقاضي تجاري' : 'Litigation Paralegal'), 
      level: isZh ? '1-3年 相关法务工作经验' : (isAr ? '1-3 سنوات خبرة' : '1–3 Years Experience'), 
      dept: isZh ? '商业诉讼争议' : (isAr ? 'التقاضي التجاري' : 'Commercial Litigation'), 
      location: isZh ? '迪拜' : (isAr ? 'دبي' : 'Dubai'), 
      type: isZh ? '全职' : (isAr ? 'دوام كامل' : 'Full-time') 
    },
    { 
      id: 3, 
      title: isZh ? '并购事务资深协理律师' : (isAr ? 'محامٍ مشارك أول - الدمج والاستحواذ' : 'Senior Associate, M&A'), 
      level: isZh ? '5年以上 PQE 执业经验' : (isAr ? '5+ سنوات خبرة بعد التأهيل' : '5+ Years PQE'), 
      dept: isZh ? '并购重组与交易' : (isAr ? 'الدمج والاستحواذ' : 'Mergers & Acquisitions'), 
      location: isZh ? '迪拜' : (isAr ? 'دبي' : 'Dubai'), 
      type: isZh ? '全职' : (isAr ? 'دوام كامل' : 'Full-time') 
    },
  ];

  const T = {
    en: {
      eyebrow: 'Join Our Team',
      title: 'Build Your Career at Lawgical',
      desc: 'We are always looking for talented, driven lawyers and legal professionals who share our commitment to excellence.',
      lifeEyebrow: 'Life at Lawgical',
      lifeTitle: 'Why Work With Us',
      peopleEyebrow: 'Our People Say',
      peopleTitle: 'Voices from the Team',
      openEyebrow: 'Open Positions',
      openTitle: 'Current Vacancies',
      applyBtn: 'Apply Now',
      speculativeText: "Don't see a role that fits? We're always interested in exceptional talent.",
      speculativeBtn: 'Send a Speculative CV'
    },
    ar: {
      eyebrow: 'انضم إلى فريقنا',
      title: 'ابنِ مسيرتك المهنية في لوجيكال',
      desc: 'نحن نبحث دائماً عن المحامين الموهوبين والشغوفين والمهنيين القانونيين الذين يشاركوننا التزامنا بالتميز.',
      lifeEyebrow: 'الحياة في لوجيكال',
      lifeTitle: 'لماذا تعمل معنا؟',
      peopleEyebrow: 'ماذا يقول موظفونا؟',
      peopleTitle: 'أصوات من الفريق',
      openEyebrow: 'الفرص المتاحة',
      openTitle: 'الوظائف الشاغرة الحالية',
      applyBtn: 'قدم الآن',
      speculativeText: 'ألا ترى دوراً مناسباً لك؟ نحن مهتمون دائماً بالمواهب الاستثنائية.',
      speculativeBtn: 'أرسل سيرتك الذاتية العامة'
    },
    zh: {
      eyebrow: '加入我们',
      title: '在 Lawgical 开启您的职业生涯',
      desc: '我们始终在寻找才华横溢、充满干劲、与我们共同追求卓越的律师及法务专业精英。',
      lifeEyebrow: '在 Lawgical 的工作与生活',
      lifeTitle: '为什么选择我们',
      peopleEyebrow: '团队心声',
      peopleTitle: '来自内部员工的声音',
      openEyebrow: '职位空缺',
      openTitle: '当前招聘岗位',
      applyBtn: '立即申请',
      speculativeText: '没有找到完全匹配的职位？我们始终对卓越的人才敞开大门。',
      speculativeBtn: '发送自荐简历'
    }
  }[lang] || {};

  return (
    <main className="bg-[var(--background)] text-[var(--text-primary)]">
      {/* Dark Header */}
      <section className="section bg-[var(--surface)] pt-32 pb-24 border-b border-[var(--color-border)]">
        <div className="container">
          <div style={{ maxWidth: 620 }}>
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--text-primary)] mb-6">{T.title}</h1>
            <div className="divider bg-brand-gold w-12 h-[2px] mb-8"></div>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
              {T.desc}
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-[var(--background)]">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.lifeEyebrow}</span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold">{T.lifeTitle}</h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map(b => (
              <div key={b.title} className="card bg-[var(--surface)]/80 border border-[var(--color-border)] p-8 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center font-heading text-lg font-bold text-brand-gold mb-6">
                  {b.title[0]}
                </div>
                <h3 className="text-xl font-heading font-bold text-[var(--text-primary)] mb-3">{b.title}</h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-[var(--surface)]">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.peopleEyebrow}</span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--text-primary)]">{T.peopleTitle}</h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="p-8 border border-[var(--color-border)] bg-[var(--background)]/60 rounded-lg border-s-4 border-s-brand-gold">
                <p className="font-heading italic text-lg text-[var(--text-primary)] leading-relaxed mb-6">"{t.quote}"</p>
                <div className="text-xs font-body font-bold text-brand-gold uppercase tracking-wider">{t.name}</div>
                <div className="text-xs text-[var(--text-secondary)] mt-1">{t.dept}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section bg-[var(--background)]">
        <div className="container">
          <div className="flex flex-wrap justify-between items-end mb-12 gap-6">
            <div>
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.openEyebrow}</span>
              <h2 className="text-2xl md:text-3xl font-heading font-bold">{T.openTitle}</h2>
            </div>
          </div>
          <div className="flex flex-col gap-4 mb-12">
            {openings.map(j => (
              <div key={j.id} className="p-6 bg-[var(--surface)] border border-[var(--color-border)] rounded-lg flex flex-wrap items-center justify-between gap-6 hover:border-brand-gold transition-all duration-300">
                <div>
                  <div className="font-heading text-lg font-bold text-[var(--text-primary)] mb-2">{j.title}</div>
                  <div className="flex flex-wrap gap-4 items-center text-xs text-[var(--text-secondary)]">
                    <span className="bg-brand-gold/15 text-brand-gold px-2.5 py-0.5 rounded font-semibold">{j.dept}</span>
                    <span>📍 {j.location}</span>
                    <span>⏱ {j.type}</span>
                    <span>{j.level}</span>
                  </div>
                </div>
                <button className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy px-6 py-2 text-xs font-semibold uppercase tracking-wider" onClick={() => onNav('contact')}>{T.applyBtn}</button>
              </div>
            ))}
          </div>
          <div className="text-center p-8 border border-dashed border-[var(--color-border)] rounded-lg bg-[var(--surface)]/40 text-[var(--text-secondary)] text-sm">
            <p className="mb-4">{T.speculativeText}</p>
            <button className="btn btn-outline-white border border-[var(--color-border)] hover:bg-[var(--color-accent-muted)] text-[var(--text-primary)] px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={() => onNav('contact')}>{T.speculativeBtn}</button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ContactPage({ lang = 'en' }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', practice: '', message: '' });
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = true;
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = true;
    if (!form.message.trim()) errs.message = true;
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSubmitted(true);
  }

  const isAr = lang === 'ar';
  const isZh = lang === 'zh';

  const T = {
    en: {
      eyebrow: 'Get in Touch',
      title: 'Contact Our Team',
      desc: 'Reach out to discuss your legal needs. Our team typically responds within one business day.',
      formHeader: 'Book a Consultation',
      formDesc: 'Fill in the form and a member of our team will be in touch shortly.',
      successHeader: 'Message Received',
      successDesc: 'Thank you. We will be in touch within one business day.',
      labelName: 'Full Name *',
      placeholderName: 'Your full name',
      labelEmail: 'Email Address *',
      labelPhone: 'Phone Number',
      labelPractice: 'Area of Law',
      labelMessage: 'Your Message *',
      placeholderMessage: 'Please briefly describe your legal matter...',
      submitBtn: 'Send Message',
      disclaimer: 'By submitting, you agree to our Privacy Policy. All information is treated in strict confidence.',
      officeHeader: 'Dubai Office',
      labelAddress: 'Address',
      labelPhoneShort: 'Phone',
      labelEmailShort: 'Email',
      labelHours: 'Office Hours',
      dubaiAddressVal: 'Unit 1602, Al Moosa Tower 2,\nSheikh Zayed Road, Dubai, UAE',
      dubaiHoursVal: 'Mon – Fri: 9:00 AM – 6:00 PM\nSat: 9:00 AM – 1:00 PM',
      presenceEyebrow: 'OUR REGIONAL PRESENCE',
      presenceTitle: 'GCC Office Network',
      dubaiMapTitle: 'Dubai Office Map'
    },
    ar: {
      eyebrow: 'تواصل معنا',
      title: 'اتصل بفريقنا',
      desc: 'تواصل معنا لمناقشة احتياجاتك القانونية. يستجيب فريقنا عادةً خلال يوم عمل واحد.',
      formHeader: 'احجز استشارة',
      formDesc: 'املأ النموذج وسيتواصل معك أحد أعضاء فريقنا قريبًا.',
      successHeader: 'تم استلام الرسالة',
      successDesc: 'شكرًا لك. سنتواصل معك خلال يوم عمل واحد.',
      labelName: 'الاسم الكامل *',
      placeholderName: 'اسمك الكامل',
      labelEmail: 'البريد الإلكتروني *',
      labelPhone: 'رقم الهاتف',
      labelPractice: 'مجال القانون',
      labelMessage: 'رسالتك *',
      placeholderMessage: 'يرجى وصف مسألتك القانونية بإيجاز...',
      submitBtn: 'إرسال الرسالة',
      disclaimer: 'بالإرسال، فإنك توافق على سياسة الخصوصية الخاصة بنا. يتم التعامل مع جميع المعلومات بسرية تامة.',
      officeHeader: 'مكتب دبي',
      labelAddress: 'العنوان',
      labelPhoneShort: 'الهاتف',
      labelEmailShort: 'البريد الإلكتروني',
      labelHours: 'ساعات العمل',
      dubaiAddressVal: 'وحدة 1602، برج الموسى 2،\nشارع الشيخ زايد، دبي، الإمارات',
      dubaiHoursVal: 'الإثنين – الجمعة: 9:00 ص – 6:00 م\nالسبت: 9:00 ص – 1:00 م',
      presenceEyebrow: 'تواجدنا الإقليمي',
      presenceTitle: 'شبكة مكاتبنا في دول الخليج',
      dubaiMapTitle: 'خريطة مكتب دبي'
    },
    zh: {
      eyebrow: '取得联系',
      title: '联系我们的团队',
      desc: '欢迎与我们联系以讨论您的法律需求。我们的团队通常会在一个工作日内回复。',
      formHeader: '预约咨询',
      formDesc: '请填写以下表格，我们的团队成员将尽快与您联系。',
      successHeader: '您的消息已收到',
      successDesc: '感谢您的来信。我们将在一个工作日内与您联系。',
      labelName: '完整姓名 *',
      placeholderName: '您的姓名',
      labelEmail: '电子邮箱 *',
      labelPhone: '电话号码',
      labelPractice: '业务领域',
      labelMessage: '您的留言 *',
      placeholderMessage: '请简要描述您的法律诉求...',
      submitBtn: '发送留言',
      disclaimer: '提交此表单即表示您同意我们的隐私政策。所有信息都将严格保密。',
      officeHeader: '迪拜总部办公室',
      labelAddress: '办公地址',
      labelPhoneShort: '联系电话',
      labelEmailShort: '电子邮件',
      labelHours: '工作时间',
      dubaiAddressVal: '阿联酋迪拜谢赫扎耶德路阿尔穆萨2号大厦1602室',
      dubaiHoursVal: '周一至周五: 9:00 AM – 6:00 PM\n周六: 9:00 AM – 1:00 PM',
      presenceEyebrow: '我们的区域版图',
      presenceTitle: '海合会（GCC）办公室网络',
      dubaiMapTitle: '迪拜总部办公室地图'
    }
  }[lang] || {};

  const practices = isZh ? [
    '公司与商业法', '并购与重组', '劳动与就业法',
    '商业诉讼', '房地产与财产法', '银行与金融法',
    '知识产权保护', '其他 / 一般咨询'
  ] : (isAr ? [
    'قانون الشركات والتجارة', 'الاندماج والاستحواذ', 'قانون العمل والتوظيف',
    'التقاضي التجاري', 'قانون العقارات والملكية', 'قانون البنوك والتمويل',
    'الملكية الفكرية', 'استفسار آخر / عام'
  ] : [
    'Corporate & Commercial Law', 'Mergers & Acquisitions', 'Employment & Labour Law',
    'Commercial Litigation', 'Real Estate & Property Law', 'Banking & Finance Law',
    'Intellectual Property', 'Other / General Enquiry'
  ]);

  const offices = [
    {
      id: 'dubai',
      name: isZh ? "迪拜总部" : (isAr ? "المقر الرئيسي في دبي" : "Dubai HQ"),
      city: isZh ? "阿联酋迪拜" : (isAr ? "دبي، الإمارات" : "Dubai, UAE"),
      address: isZh ? "阿联酋迪拜谢赫扎耶德路阿尔穆萨2号大厦1602室" : (isAr ? "برج الموسى 2، شارع الشيخ زايد، دبي، الإمارات" : "Unit 1602, Al Moosa Tower 2, Sheikh Zayed Road, Dubai, UAE"),
      phone: "+971 4 299 6542",
      email: "info@lawgicalgroup.com",
      hours: isZh ? "周一至周五: 9:00 AM – 6:00 PM\n周六: 9:00 AM – 1:00 PM" : (isAr ? "الإثنين – الجمعة: 9:00 ص – 6:00 م\nالسبت: 9:00 ص – 1:00 م" : "Mon – Fri: 9:00 AM – 6:00 PM\nSat: 9:00 AM – 1:00 PM"),
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178652392705!2d55.2713788!3d25.2040582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348a6d859d%3A0x8fc2e4c414902095!2sAl%20Moosa%20Tower%202!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae",
      coords: { x: 76, y: 36 }
    },
    {
      id: 'abudhabi',
      name: isZh ? "阿布扎比办公室" : (isAr ? "مكتب أبوظبي" : "Abu Dhabi Office"),
      city: isZh ? "阿联酋阿布扎比" : (isAr ? "أبوظبي، الإمارات" : "Abu Dhabi, UAE"),
      address: isZh ? "阿联酋阿布扎比玛丽亚岛 ADGM 广场 Al Sila 大厦 24 层" : (isAr ? "برج الصِلة، الطابق 24، ساحة سوق أبوظبي العالمي، جزيرة المارية، أبوظبي" : "Al Sila Tower, Level 24, ADGM Square, Al Maryah Island, Abu Dhabi, UAE"),
      phone: "+971 2 444 8292",
      email: "abudhabi@lawgicalgroup.com",
      hours: isZh ? "周一至周五: 9:00 AM – 6:00 PM" : (isAr ? "الإثنين – الجمعة: 9:00 ص – 6:00 م" : "Mon – Fri: 9:00 AM – 6:00 PM"),
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3630.9329767851177!2d54.3848777!3d24.5009101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e665efb58e6e9%3A0xe54e60156d68b655!2sAl%20Sila%20Tower!5e0!3m2!1sen!2sae!4v1700000000001!5m2!1sen!2sae",
      coords: { x: 69, y: 44 }
    },
    {
      id: 'riyadh',
      name: isZh ? "利雅得办公室" : (isAr ? "مكتب الرياض" : "Riyadh Office"),
      city: isZh ? "沙特利雅得" : (isAr ? "الرياض، السعودية" : "Riyadh, KSA"),
      address: isZh ? "沙特阿拉伯利雅得阿卜杜拉国王金融区 (KAFD)" : (isAr ? "مركز الملك عبد الله المالي (كافد)، الرياض، المملكة العربية السعودية" : "King Abdullah Financial District (KAFD), Riyadh, Saudi Arabia"),
      phone: "+966 11 800 2931",
      email: "riyadh@lawgicalgroup.com",
      hours: isZh ? "周日至周四: 9:00 AM – 6:00 PM" : (isAr ? "الأحد – الخميس: 9:00 ص – 6:00 م" : "Sun – Thu: 9:00 AM – 6:00 PM"),
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.25433282928!2d46.6385419!3d24.7611844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2eedcf6aa98dbd%3A0xd6891ebbe2947113!2sKing%20Abdullah%20Financial%20District!5e0!3m2!1sen!2ssa!4v1700000000002!5m2!1sen!2ssa",
      coords: { x: 28, y: 62 }
    }
  ];

  const currentOffice = offices[selectedIdx];

  // Generate a premium digital dot grid for the map background
  const gridDots = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 15; c++) {
      gridDots.push({ x: c * 35 + 15, y: r * 35 + 20 });
    }
  }

  return (
    <main className="bg-[var(--background)] text-[var(--text-primary)]">
      {/* Dark Header */}
      <section className="section bg-[var(--surface)] pt-32 pb-24 border-b border-[var(--color-border)]">
        <div className="container">
          <div style={{ maxWidth: 580 }}>
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--text-primary)] mb-6">{T.title}</h1>
            <div className="divider bg-brand-gold w-12 h-[2px] mb-8"></div>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
              {T.desc}
            </p>
          </div>
        </div>
      </section>

      {/* Form + Info */}
      <section className="section bg-[var(--background)]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Form */}
            <div className="lg:col-span-7 bg-[var(--surface)] border border-[var(--color-border)] rounded-lg p-8 md:p-10">
              <h2 className="text-2xl font-heading font-bold text-[var(--text-primary)] mb-2">{T.formHeader}</h2>
              <p className="text-xs text-[var(--text-secondary)] mb-8">{T.formDesc}</p>
              {submitted ? (
                <div className="text-center py-16">
                  <div className="text-brand-gold text-5xl mb-6">✓</div>
                  <h3 className="text-2xl font-heading font-bold text-[var(--text-primary)] mb-2">{T.successHeader}</h3>
                  <p className="text-[var(--text-secondary)] text-sm">{T.successDesc}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-body font-bold text-[var(--text-secondary)] uppercase tracking-wider" htmlFor="cf-name">{T.labelName}</label>
                      <input id="cf-name" className={`form-input bg-[var(--background)]/60 border rounded-lg p-3 text-[var(--text-primary)] focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all ${errors.name ? 'border-red-500' : 'border-[var(--color-border)]'}`} type="text" required placeholder={T.placeholderName} value={form.name} onChange={e => { setForm(f => ({ ...f, name: e.target.value })); setErrors(er => ({ ...er, name: false })); }} />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-body font-bold text-[var(--text-secondary)] uppercase tracking-wider" htmlFor="cf-email">{T.labelEmail}</label>
                      <input id="cf-email" className={`form-input bg-[var(--background)]/60 border rounded-lg p-3 text-[var(--text-primary)] focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all ${errors.email ? 'border-red-500' : 'border-[var(--color-border)]'}`} type="email" required placeholder="you@company.com" value={form.email} onChange={e => { setForm(f => ({ ...f, email: e.target.value })); setErrors(er => ({ ...er, email: false })); }} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-body font-bold text-[var(--text-secondary)] uppercase tracking-wider" htmlFor="cf-phone">{T.labelPhone}</label>
                      <input id="cf-phone" className="form-input bg-[var(--background)]/60 border border-[var(--color-border)] rounded-lg p-3 text-[var(--text-primary)] focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all" type="tel" placeholder="+971 XX XXX XXXX" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                    </div>
                  </div>
                  
                  {/* Segmented Chips for practice selection */}
                  <div className="flex flex-col gap-3 mb-6">
                    <label className="text-[10px] font-body font-bold text-[var(--text-secondary)] uppercase tracking-wider">{T.labelPractice}</label>
                    <div className="flex flex-wrap gap-2">
                      {practices.map(p => {
                        const isActive = form.practice === p;
                        return (
                          <button
                            key={p}
                            type="button"
                            className={`segmented-chip ${isActive ? 'active' : ''}`}
                            onClick={() => setForm(f => ({ ...f, practice: p }))}
                          >
                            {p}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 mb-6">
                    <label className="text-[10px] font-body font-bold text-[var(--text-secondary)] uppercase tracking-wider" htmlFor="cf-message">{T.labelMessage}</label>
                    <textarea id="cf-message" className={`form-input bg-[var(--background)]/60 border rounded-lg p-3 text-[var(--text-primary)] focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all h-32 ${errors.message ? 'border-red-500' : 'border-[var(--color-border)]'}`} required placeholder={T.placeholderMessage} value={form.message} onChange={e => { setForm(f => ({ ...f, message: e.target.value })); setErrors(er => ({ ...er, message: false })); }}></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy w-full py-3 text-xs font-bold uppercase tracking-wider">
                    {T.submitBtn}
                  </button>
                  <p className="text-[10.5px] text-[var(--text-secondary)] text-center mt-3">
                    {T.disclaimer}
                  </p>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div>
                <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-4">{T.officeHeader}</span>
                <div className="flex flex-col gap-6">
                  {[
                    { icon: '📍', label: T.labelAddress, value: T.dubaiAddressVal },
                    { icon: '📞', label: T.labelPhoneShort, value: '+971 4 299 6542' },
                    { icon: '✉', label: T.labelEmailShort, value: 'info@lawgicalgroup.com' },
                    { icon: '⏰', label: T.labelHours, value: T.dubaiHoursVal },
                  ].map(item => (
                    <div key={item.label} className="flex gap-4 items-start">
                      <span className="text-xl text-brand-gold">{item.icon}</span>
                      <div>
                        <div className="text-[10px] font-body font-bold text-brand-gold uppercase tracking-wider mb-1">{item.label}</div>
                        <div className="text-sm text-[var(--text-secondary)] leading-relaxed" style={{ whiteSpace: 'pre-line' }}>{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map Preview */}
              <div className="h-56 bg-[var(--surface)] border border-[var(--color-border)] rounded-lg overflow-hidden relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178652392705!2d55.2713788!3d25.2040582!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348a6d859d%3A0x8fc2e4c414902095!2sAl%20Moosa%20Tower%202!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title={T.dubaiMapTitle}
                ></iframe>
              </div>
            </div>

            {/* GCC Interactive Map Section */}
            <div className="lg:col-span-12 mt-12 border-t border-[var(--color-border)] pt-12">
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">
                {T.presenceEyebrow}
              </span>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--text-primary)] mb-8">
                {T.presenceTitle}
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* SVG GCC map */}
                <div className="lg:col-span-6 min-h-[320px] bg-[var(--surface)] border border-[var(--color-border)] rounded-lg relative overflow-hidden flex items-center justify-center p-6">
                  <div className="absolute inset-0 opacity-5" style={{
                    backgroundImage: 'radial-gradient(var(--color-accent) 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                  }}></div>
                  
                  <svg viewBox="0 0 500 300" className="w-full h-full opacity-35 pointer-events-none">
                    <path d="M 140,192 Q 250,150 350,138 Q 425,120 390,108" fill="none" stroke="var(--color-accent)" strokeWidth="1.5" strokeDasharray="4,4" />
                    {gridDots.map((dot, i) => {
                      // rough mask for arabian peninsula shape to look very high-end and designer
                      const isLand = (dot.x > 80 && dot.x < 420 && dot.y > 60 && dot.y < 240);
                      if (!isLand) return null;
                      return (
                        <circle key={i} cx={dot.x} cy={dot.y} r="2" fill="var(--color-accent)" opacity="0.35" />
                      );
                    })}
                  </svg>
                  
                  {offices.map((office, idx) => {
                    const isSelected = selectedIdx === idx;
                    return (
                      <button
                        key={office.id}
                        type="button"
                        className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-30"
                        style={{ left: `${office.coords.x}%`, top: `${office.coords.y}%` }}
                        onClick={() => setSelectedIdx(idx)}
                      >
                        <span className="relative flex h-6 w-6">
                          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75 ${isSelected ? 'scale-150' : 'scale-90 opacity-20'}`}></span>
                          <span className={`relative inline-flex rounded-full h-6 w-6 border border-white/20 items-center justify-center transition-all ${isSelected ? 'bg-brand-gold text-brand-navy shadow-lg' : 'bg-[var(--surface)] text-brand-gold hover:bg-brand-gold/15'}`}>
                            <span className="text-[10px]">📍</span>
                          </span>
                        </span>
                        <span className={`absolute top-7 start-1/2 -translate-x-1/2 bg-[var(--surface)] border border-[var(--color-border)] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-lg whitespace-nowrap transition-opacity text-[var(--text-primary)] ${isSelected ? 'opacity-100' : 'opacity-60 group-hover:opacity-100'}`}>
                          {office.city}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Office Details + Map Frame */}
                <div className="lg:col-span-6 flex flex-col justify-between gap-6">
                  <div className="bg-[var(--surface)] border border-[var(--color-border)] rounded-lg p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-body font-bold text-brand-gold uppercase tracking-widest block mb-1">{currentOffice.city}</span>
                      <h3 className="text-xl font-heading font-bold text-[var(--text-primary)] mb-4">{currentOffice.name}</h3>
                      
                      <div className="flex flex-col gap-3 text-xs text-[var(--text-secondary)]">
                        <div>
                          <strong className="text-[var(--text-primary)] block mb-0.5">{T.labelAddress}</strong>
                          <span className="leading-relaxed">{currentOffice.address}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <strong className="text-[var(--text-primary)] block mb-0.5">{T.labelPhoneShort}</strong>
                            <span>{currentOffice.phone}</span>
                          </div>
                          <div>
                            <strong className="text-[var(--text-primary)] block mb-0.5">{T.labelEmailShort}</strong>
                            <span>{currentOffice.email}</span>
                          </div>
                        </div>
                        <div>
                          <strong className="text-[var(--text-primary)] block mb-0.5">{T.labelHours}</strong>
                          <span style={{ whiteSpace: 'pre-line' }}>{currentOffice.hours}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="h-44 bg-[var(--surface)] border border-[var(--color-border)] rounded-lg overflow-hidden relative">
                    <iframe
                      key={currentOffice.id}
                      src={currentOffice.mapUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={currentOffice.name}
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}

function ClientsPage({ onNav, lang }) {
  const [playingCardId, setPlayingCardId] = useState(null);
  const [immersionProgress, setImmersionProgress] = useState(0);
  const immersionRef = useRef(null);
  
  const [hoveredLogo, setHoveredLogo] = useState(null);

  const trackerSections = [
    { id: 'clients-hero', labelEn: 'Immersion Hero', labelAr: 'مقدمة الغمر' },
    { id: 'client-universe', labelEn: 'Client Universe', labelAr: 'عالم العملاء' },
    { id: 'clients-mosaic', labelEn: 'Media Showcase', labelAr: 'معرض الفيديوهات' },
    { id: 'clients-trust', labelEn: 'Trust Metrics', labelAr: 'مؤشرات الثقة' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!immersionRef.current) return;
      const rect = immersionRef.current.getBoundingClientRect();
      const containerHeight = rect.height;
      const viewportHeight = window.innerHeight;
      const scrolled = -rect.top;
      const maxScroll = containerHeight - viewportHeight;
      if (maxScroll <= 0) return;
      let p = scrolled / maxScroll;
      p = Math.max(0, Math.min(1, p));
      setImmersionProgress(p);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible'); entry.target.setAttribute('data-visible', 'true');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  const isAr = lang === 'ar';
  const isZh = lang === 'zh';

  const quoteOpacity = Math.max(0, 1 - immersionProgress / 0.45);
  const videoOpacity = Math.min(1, Math.max(0, (immersionProgress - 0.2) / 0.4));
  const videoScale = 0.8 + Math.min(0.2, Math.max(0, (immersionProgress - 0.3) / 0.45) * 0.44);

  return (
    <main className="bg-[var(--color-bg)] text-[var(--color-text)] relative">

      <section className="immersion-container" ref={immersionRef} id="clients-hero">
        <div className="immersion-sticky">
          <div className="immersion-quote-wrapper" style={{ opacity: quoteOpacity, transform: `scale(${1 - immersionProgress * 0.15})` }}>
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-4">
              {isAr ? 'علاقات الثقة' : 'SHIELD OF TRUST'}
            </span>
            <blockquote className="immersion-quote-text shield-quote">
              {isAr 
                ? '“الثقة لا تُمنح بل تُبنى بالإنجاز والالتزام المطلق”'
                : '“Trust is not granted; it is built through relentless commitment and measurable outcomes.”'}
            </blockquote>
            <cite className="immersion-quote-author text-brand-gold">{isAr ? 'مجموعة لوجيكال' : 'Lawgical Group'}</cite>
          </div>

          <div 
            className="immersion-video-card-wrap" 
            style={{ 
              opacity: videoOpacity, 
              transform: `scale(${videoScale})` 
            }}
          >
            <InlineVideoCard
              key="hero-c1"
              cardId="hero-c1"
              video={CLIENT_STORIES_VIDEOS[0]}
              playingCardId={playingCardId}
              setPlayingCardId={setPlayingCardId}
              isLarge={true}
              lang={lang}
            />
          </div>
        </div>
      </section>

      {/* Editorial commitment intro */}
      <section className="section bg-[var(--color-bg-surface)] border-b border-[var(--color-border)]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">
                {isAr ? 'الريادة والالتزام' : 'COMMITMENT TO EXCELLENCE'}
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--color-text)] mb-6">
                {isAr ? 'مستشاركم القانوني الموثوق عبر الإمارات والخليج' : 'Your Legal Shield Across the UAE and GCC'}
              </h2>
              <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-6">
                {isAr
                  ? 'على مدى عقدين من الزمان، مثلنا كبرى الشركات والكيانات التجارية في دولة الإمارات العربية المتحدة. نحن لا نقدم المشورة القانونية فحسب، بل نحرص على دمج حلولنا بالأهداف التجارية لعملائنا.'
                  : 'For over two decades, we have represented corporate bodies and entrepreneurs. We align legal parameters with commercial goals, ensuring that your enterprise operates progressively and securely.'}
              </p>
              <button className="btn btn-outline-white border-[var(--color-border)] text-[var(--color-text)] hover:text-brand-gold px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={() => onNav('contact')}>
                {isAr ? 'تواصل معنا' : 'Get in Touch'}
              </button>
            </div>
            <div className="border border-[var(--color-border)] bg-[var(--color-bg-card)] p-8 rounded-lg">
              <span className="text-brand-gold font-serif text-6xl opacity-30 select-none block h-6">“</span>
              <p className="font-heading italic text-sm md:text-base leading-relaxed text-[var(--color-text)] mt-4 mb-6">
                {isAr
                  ? 'ساعدنا فريق تحصيل لوجيكال في استرداد مدفوعاتنا المتأخرة الطويلة والتي بدت مستحيلة بالنسبة لنا. التزام مذهل ونزاهة كاملة.'
                  : 'Lawgical collection team has helped us in recovery of our long overdue payments which seemed impossible to us. Commendable integrity.'}
              </p>
              <div className="text-xs font-body font-bold text-brand-gold uppercase tracking-wider">Nikhat Badami</div>
              <div className="text-[10px] text-[var(--color-text-muted)] mt-1">{isAr ? 'المدير المالي' : 'Finance Director'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT LOGO SHOWCASE SECTION */}
      <section className="section bg-[var(--color-bg)] border-b border-[var(--color-border)]" id="client-universe">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12 fade-in">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">
              {isAr ? 'شركاء النجاح' : 'CLIENTS'}
            </span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)]">
              {isAr ? 'عالم تفاعلي لشركائنا التجاريين' : 'Corporate Partner Ecosystem'}
            </h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>

          <div className="flex flex-col gap-6 w-full">
            {/* Row 1 -> Left */}
            <div className="logo-marquee-row">
              <div className="logo-marquee-track-left">
                {LOGO_ROW1.concat(LOGO_ROW1).map((client, idx) => (
                  <div key={`${client.id}-r1-${idx}`} className="logo-showcase-item">
                    <img src={client.path} alt={client.name} className="logo-showcase-img" />
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2 -> Right */}
            <div className="logo-marquee-row">
              <div className="logo-marquee-track-right">
                {LOGO_ROW2.concat(LOGO_ROW2).map((client, idx) => (
                  <div key={`${client.id}-r2-${idx}`} className="logo-showcase-item">
                    <img src={client.path} alt={client.name} className="logo-showcase-img" />
                  </div>
                ))}
              </div>
            </div>

            {/* Row 3 -> Left */}
            <div className="logo-marquee-row">
              <div className="logo-marquee-track-left">
                {LOGO_ROW3.concat(LOGO_ROW3).map((client, idx) => (
                  <div key={`${client.id}-r3-${idx}`} className="logo-showcase-item">
                    <img src={client.path} alt={client.name} className="logo-showcase-img" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MEDIA BRAND SHOWCASE (VIDEO MOSAIC) */}
      <section className="section bg-[var(--color-bg-surface)] border-b border-[var(--color-border)]" id="clients-mosaic">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16 fade-in">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">
              {isAr ? 'الأرشيف المرئي' : 'MEDIA BRAND SHOWCASE'}
            </span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)]">
              {isAr ? 'شواهد النجاح والريادة في المحاكم والحلول الودية' : 'Lawgical in Action: Client Testimonials'}
            </h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>

          <div className="video-mosaic-grid">
            {/* Card 1: Large Featured Card */}
            <InlineVideoCard
              key="mosaic-c1"
              cardId="mosaic-c1"
              video={CLIENT_STORIES_VIDEOS[0]}
              playingCardId={playingCardId}
              setPlayingCardId={setPlayingCardId}
              isLarge={true}
              className="col-span-12 md:col-span-8 fade-in"
              lang={lang}
            />

            {/* Card 2: Medium Card */}
            <InlineVideoCard
              key="mosaic-c2"
              cardId="mosaic-c2"
              video={CLIENT_STORIES_VIDEOS[1]}
              playingCardId={playingCardId}
              setPlayingCardId={setPlayingCardId}
              isLarge={false}
              className="col-span-12 md:col-span-4 fade-in"
              lang={lang}
            />

            {/* Card 3: Small Card */}
            <InlineVideoCard
              key="mosaic-c3"
              cardId="mosaic-c3"
              video={CLIENT_STORIES_VIDEOS[2]}
              playingCardId={playingCardId}
              setPlayingCardId={setPlayingCardId}
              isLarge={false}
              className="col-span-12 md:col-span-4 fade-in"
              lang={lang}
            />

            {/* Card 4: Small Card */}
            <InlineVideoCard
              key="mosaic-c4"
              cardId="mosaic-c4"
              video={CLIENT_STORIES_VIDEOS[3]}
              playingCardId={playingCardId}
              setPlayingCardId={setPlayingCardId}
              isLarge={false}
              className="col-span-12 md:col-span-4 fade-in"
              lang={lang}
            />

            {/* Card 5: Small Card */}
            <InlineVideoCard
              key="mosaic-c5"
              cardId="mosaic-c5"
              video={CLIENT_STORIES_VIDEOS[4]}
              playingCardId={playingCardId}
              setPlayingCardId={setPlayingCardId}
              isLarge={false}
              className="col-span-12 md:col-span-4 fade-in"
              lang={lang}
            />
          </div>
        </div>
      </section>

      {/* TRUST METRICS SECTION */}
      <section className="section bg-[var(--color-bg)]" id="clients-trust">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="stat-item fade-in">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="98%" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isAr ? 'نسبة النجاح الإجمالية' : 'Total Success Rate'}</div>
            </div>
            <div className="stat-item fade-in">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="200+" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isAr ? 'عملاء الشركات النشطين' : 'Active Corporate Clients'}</div>
            </div>
            <div className="stat-item fade-in">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="20+" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isAr ? 'عقود من الخبرة بالدولة' : 'Years of UAE Advocacy'}</div>
            </div>
            <div className="stat-item fade-in">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="130+" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isAr ? 'دولة ممثلة بالشبكة' : 'Global Desks Represented'}</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function SustainabilityNetwork() {
  const [hovered, setHovered] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setMouse({ x, y });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setMouse({ x: 0, y: 0 });
  };

  const nodes = [
    { x: 150, y: 150, r: 8, label: 'UN SDGs', shift: 3 },
    { x: 70, y: 70, r: 5, label: 'Gender Equality', shift: 8 },
    { x: 230, y: 80, r: 5, label: 'Climate Action', shift: 6 },
    { x: 60, y: 220, r: 5, label: 'Quality Education', shift: 7 },
    { x: 240, y: 230, r: 5, label: 'Decent Work', shift: 5 },
    { x: 150, y: 40, r: 5, label: 'Partnerships', shift: 9 }
  ];

  const connections = [
    [0, 1], [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 5], [5, 2], [2, 4], [4, 3], [3, 1]
  ];

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="w-full aspect-square bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-lg relative overflow-hidden flex items-center justify-center"
      style={{ cursor: 'pointer' }}
    >
      <svg viewBox="0 0 300 300" className="w-[85%] h-[85%]">
        {connections.map(([from, to], idx) => {
          const fromNode = nodes[from];
          const toNode = nodes[to];
          const x1 = fromNode.x + mouse.x * fromNode.shift;
          const y1 = fromNode.y + mouse.y * fromNode.shift;
          const x2 = toNode.x + mouse.x * toNode.shift;
          const y2 = toNode.y + mouse.y * toNode.shift;
          return (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={hovered ? 'var(--color-accent)' : 'var(--color-border)'}
              strokeWidth={hovered ? 1.5 : 1}
              className="transition-colors duration-300"
              style={{
                filter: hovered ? 'drop-shadow(0 0 4px var(--color-accent))' : 'none'
              }}
            />
          );
        })}

        {nodes.map((node, idx) => {
          const x = node.x + mouse.x * node.shift;
          const y = node.y + mouse.y * node.shift;
          return (
            <g key={idx}>
              <circle
                cx={x}
                cy={y}
                r={node.r}
                fill={idx === 0 ? 'var(--color-accent)' : 'var(--color-bg)'}
                stroke="var(--color-accent)"
                strokeWidth={1.5}
                className="transition-all duration-300"
                style={{
                  filter: hovered ? 'drop-shadow(0 0 6px var(--color-accent))' : 'none'
                }}
              />
              {hovered && (
                <text
                  x={x}
                  y={y - 10}
                  textAnchor="middle"
                  fill="var(--color-accent)"
                  fontSize="7"
                  fontWeight="bold"
                  letterSpacing="0.05em"
                  className="font-body transition-all duration-300"
                >
                  {node.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function CSRPage({ lang }) {
  const isAr = lang === 'ar';
  const isZh = lang === 'zh';
  
  // Timeline Stages
  const [activeStage, setActiveStage] = useState('education');
  
  // Inline Video state
  const [playingCardId, setPlayingCardId] = useState(null);
  
  // Scroll reveal visibility trigger
  const [csrStoryVisible, setCsrStoryVisible] = useState(false);
  const csrStoryRef = useRef(null);

  const trackerSections = [
    { id: 'csr-impact', labelEn: 'Lawgical Impact', labelAr: 'مبادرات الأثر' },
    { id: 'csr-chapters', labelEn: 'Chapters Gallery', labelAr: 'معرض المبادرات' },
    { id: 'csr-unsdg', labelEn: 'UN Social Goals', labelAr: 'أهداف التنمية المستدامة' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setCsrStoryVisible(true);
      }
    }, { threshold: 0.1 });
    if (csrStoryRef.current) {
      observer.observe(csrStoryRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const timelineStages = [
    {
      id: 'education',
      titleEn: 'Education Support',
      titleAr: 'دعم التعليم والمنح',
      titleZh: '教育支持',
      descEn: 'Funding legal academic scholarships and distributing educational reference books for local UAE schools.',
      descAr: 'تمويل المنح الدراسية الأكاديمية القانونية وتوفير المراجع التعليمية لطلاب المدارس الإماراتية.',
      descZh: '资助法律学术奖学金，并为阿联酋本地学校分发教育参考书籍。'
    },
    {
      id: 'awareness',
      titleEn: 'Legal Awareness',
      titleAr: 'التثقيف والتوعية العامة',
      titleZh: '法律普及',
      descEn: 'Publishing free digital guidebooks and holding community legal education seminars on UAE civil codes.',
      descAr: 'نشر كتيبات التوعية الرقمية وتنظيم الندوات العامة لشرح الحقوق والواجبات بموجب القوانين المدنية.',
      descZh: '发布免费的数字指南，并举办关于阿联酋民法典的社区法律教育研讨会。'
    },
    {
      id: 'support',
      titleEn: 'Community Support',
      titleAr: 'الرعاية والدعم المجتمعي',
      titleZh: '社区援助',
      descEn: 'Providing pro bono legal representation in landlord disputes, labor claims, and family status affairs.',
      descAr: 'تقديم تمثيل قانوني مجاني (بدون أجر) للأفراد والعمال في قضايا الإيجار ومنازعات العمل والأحوال الشخصية.',
      descZh: '在房屋租赁纠纷、劳动索赔和家庭身份事务中提供公益性法律代理。'
    },
    {
      id: 'collaboration',
      titleEn: 'International Collaboration',
      titleAr: 'الشراكة الدولية والتكامل',
      titleZh: '国际合作',
      descEn: 'Aligning corporate practices with UN sustainability frameworks and cooperating with international legal aid bodies.',
      descAr: 'مواءمة السياسات مع أهداف التنمية المستدامة للأمم المتحدة والتعاون مع جمعيات المساعدة القانونية العالمية.',
      descZh: '将公司业务实践与联合国可持续发展框架相对接，并与国际法律援助机构开展合作。'
    }
  ];

  const floatingCards = [
    { 
      titleEn: 'Scholarships', 
      titleAr: 'المنح الدراسية', 
      titleZh: '学术奖学金',
      descEn: 'Annual funding for law school candidates.', 
      descAr: 'دعم سنوي للحقوقيين الصاعدين.',
      descZh: '为杰出法学学子提供年度奖学金资助。',
      image: '/images/insights/corporate_law.png'
    },
    { 
      titleEn: 'Women Empowerment', 
      titleAr: 'تمكين المرأة', 
      titleZh: '女性赋权',
      descEn: 'Fostering leadership paths for women.', 
      descAr: 'تعزيز وتطوير الكفاءات القيادية النسائية.',
      descZh: '助力女性职业成长，拓宽管理与领导力路径。',
      image: '/images/insights/employment.png'
    },
    { 
      titleEn: 'Legal Education', 
      titleAr: 'التعليم القانوني', 
      titleZh: '法律普及',
      descEn: 'Public seminars and digital guidebooks.', 
      descAr: 'ندوات عامة وكتيبات حقوقية مجانية.',
      descZh: '举办公共法律科普研讨会，发布数字化普法手册。',
      image: '/images/insights/regulatory.png'
    },
    { 
      titleEn: 'Community Welfare', 
      titleAr: 'الرعاية المجتمعية', 
      titleZh: '社区福利',
      descEn: 'Pro bono family and labor disputes.', 
      descAr: 'تمثيل ودي وقضائي مجاني للعمال والأسر.',
      descZh: '为家庭劳务纠纷及困难群众提供公益代理。',
      image: '/images/insights/arbitration.png'
    },
    { 
      titleEn: 'UN Sustainability', 
      titleAr: 'البيئة المستدامة', 
      titleZh: '联合国可持续发展',
      descEn: 'Eco-friendly paperless setups.', 
      descAr: 'تعزيز ممارسات الاستدامة والبيئة الخضراء.',
      descZh: '践行绿色低碳理念，构建无纸化智能办公生态。',
      image: '/images/insights/real_estate.png'
    }
  ];

  // Include all CSR videos, including csr5, in their respective categories
  const philanthropyVideos = CSR_VIDEOS.filter(v => v.category === 'philanthropy');
  const sustainabilityVideos = CSR_VIDEOS.filter(v => v.category === 'sustainability');
  const empowermentVideos = CSR_VIDEOS.filter(v => v.category === 'empowerment');

  return (
    <main className="bg-[var(--color-bg)] text-[var(--color-text)] relative">

      {/* Lawgical Impact Experience */}
      <section 
        ref={csrStoryRef}
        className={`section aurora-bg relative ${csrStoryVisible ? 'active' : ''}`} 
        id="csr-impact"
      >
        <div className="aurora-glow-1"></div>
        <div className="aurora-glow-2"></div>

        <div className="container relative z-10">
          {/* Headline (Sequential 1) */}
          <div className="text-center max-w-3xl mx-auto mb-16 reveal-fade-up">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">
              {isZh ? '社区足迹与社会责任' : (isAr ? 'العطاء والأثر المجتمعي' : 'LAWGICAL IMPACT')}
            </span>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-text)] mb-4">
              {isZh ? '爱心、关怀与希望' : (isAr ? 'الحب والرعاية والأمل' : 'Love, Care & Hope')}
            </h1>
            <p className="text-[var(--color-text-muted)] text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
              {isZh 
                ? '以专业所长服务社会，致力于在阿联酋本地社区实现切实且可衡量的社会效益。'
                : (isAr ? 'تحويل الخبرة والممارسة القانونية إلى مبادرات ملموسة وذات أثر حقيقي في المجتمع الإماراتي.' : 'Turning legal expertise into measurable community impact.')}
            </p>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-6"></div>
          </div>

          {/* Animated Counters (Sequential 2) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20 reveal-fade-up delay-100">
            <div className="stat-item text-center">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="250+" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isZh ? '公益法律服务时长' : (isAr ? 'ساعة استشارة مجانية' : 'Pro Bono Hours')}</div>
            </div>
            <div className="stat-item text-center">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="120+" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isZh ? '扶助社区案件数' : (isAr ? 'قضية مجتمعية مدعومة' : 'Community Cases Supported')}</div>
            </div>
            <div className="stat-item text-center">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="18+" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isZh ? '合作伙伴机构' : (isAr ? 'منظمة شريكة' : 'Partner Organizations')}</div>
            </div>
            <div className="stat-item text-center">
              <div className="stat-number text-brand-gold">
                <AnimatedCounter endValue="1000+" />
              </div>
              <div className="stat-label text-[var(--color-text-muted)]">{isZh ? '受益社区群众' : (isAr ? 'شخص مستفيد' : 'Lives Impacted')}</div>
            </div>
          </div>

          {/* Floating Impact Cards (Sequential 3) */}
          <div className="mb-20 reveal-fade-up delay-300">
            <h3 className="text-center font-heading text-lg font-bold text-brand-gold mb-10">
              {isZh ? '社会责任核心支柱' : (isAr ? 'ركائز مبادرة الأثر المجتمعي' : 'CSR Impact Pillars')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-6">
              {floatingCards.map((card, idx) => {
                const title = isZh ? card.titleZh : (isAr ? card.titleAr : card.titleEn);
                const desc = isZh ? card.descZh : (isAr ? card.descAr : card.descEn);
                return (
                  <div 
                    key={idx} 
                    className="csr-hover-card glass-card p-6 flex flex-col justify-between group overflow-hidden min-h-[185px] bg-[var(--color-bg-card)] border-[var(--color-border)] text-[var(--color-text)]"
                  >
                    {/* Background Image */}
                    <img src={card.image} alt="" className="csr-hover-card-bg" />
                    {/* Dark Overlay */}
                    <div className="csr-hover-card-overlay"></div>

                    <div className="relative z-10">
                      <span className="text-brand-gold text-xl mb-4 block">✦</span>
                      <h4 className="text-sm font-heading font-bold text-[var(--color-text)] mb-2">
                        {title}
                      </h4>
                    </div>
                    <p className="relative z-10 text-[11px] text-[var(--color-text-muted)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-20 overflow-hidden mt-2">
                      {desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Horizontal Timeline (Sequential 4) */}
          <div className="reveal-fade-up delay-500">
            <h3 className="text-center font-heading text-lg font-bold text-brand-gold mb-10">
              {isZh ? '社会效应发展历程' : (isAr ? 'مسار العطاء والأثر' : 'Horizontal Impact Journey')}
            </h3>
            
            {/* Horizontal timeline bar */}
            <div className="relative flex justify-between items-center max-w-4xl mx-auto mb-10 px-4">
              <div className="absolute start-0 end-0 h-[2px] bg-white/10 z-0"></div>
              
              {timelineStages.map((stage) => {
                const isActive = activeStage === stage.id;
                return (
                  <button 
                    key={stage.id} 
                    className="relative z-10 flex flex-col items-center group focus:outline-none"
                    onClick={() => setActiveStage(stage.id)}
                    onMouseEnter={() => setActiveStage(stage.id)}
                  >
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-brand-gold border-brand-gold text-brand-navy scale-110 shadow-lg' : 'bg-[var(--color-bg-card)] border-[var(--color-border)] text-[var(--color-text-muted)] group-hover:border-brand-gold'}`}>
                      ✦
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider mt-2 transition-colors duration-300 ${isActive ? 'text-brand-gold' : 'text-[var(--color-text-muted)] group-hover:text-[var(--color-text)]'}`}>
                      {isZh 
                        ? (stage.id === 'education' ? '教育' : stage.id === 'awareness' ? '普法' : stage.id === 'support' ? '援助' : '合作') 
                        : (isAr ? (stage.id === 'education' ? 'التعليم' : stage.id === 'awareness' ? 'التوعية' : stage.id === 'support' ? 'الدعم' : 'التحالف') : stage.id)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Stage content detail */}
            <div className="max-w-2xl mx-auto glass-card p-8 text-center min-h-[140px] bg-[var(--color-bg-card)] border border-brand-gold/20 flex flex-col justify-center">
              {timelineStages.map((stage) => {
                if (stage.id !== activeStage) return null;
                const stageTitle = isZh ? stage.titleZh : (isAr ? stage.titleAr : stage.titleEn);
                const stageDesc = isZh ? stage.descZh : (isAr ? stage.descAr : stage.descEn);
                return (
                  <div key={stage.id} className="animate-fade-in">
                    <h4 className="text-lg font-heading font-bold text-brand-gold mb-2">
                      {stageTitle}
                    </h4>
                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                      {stageDesc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* RESTORED CSR VIDEO CHAPTERS GALLERY */}
      <section className="section bg-[var(--color-bg-surface)] border-b border-[var(--color-border)]" id="csr-chapters">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{isAr ? 'معرض مبادراتنا الاجتماعية' : 'CSR CASE DOSSIERS'}</span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)]">{isAr ? 'فصول المسؤولية الاجتماعية والالتزام' : 'Initiatives Showcase & Testimonials'}</h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>
          
          {/* Chapter 1: Philanthropy */}
          <div id="chapter-philanthropy" data-chapter="philanthropy" className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-32 items-start">
            <div className="lg:col-span-4 sticky top-[120px] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-8 rounded-lg backdrop-blur-md">
              <span className="text-brand-gold text-[10px] uppercase font-bold tracking-widest block mb-2">{isAr ? 'الفصل الأول' : 'CHAPTER ONE'}</span>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)] mb-4">{isAr ? 'العمل الخيري والإنساني' : 'Philanthropy & Care'}</h3>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-6">
                {isAr ? 'ندعم الفعاليات الخيرية ومبادرات رعاية الأسر في دولة الإمارات، مع التركيز على إشراك موظفينا لبناء روابط حقيقية.' : 'Supporting charitable programs and health drives that offer care to local communities in Dubai and across the UAE.'}
              </p>
              <div className="border-t border-[var(--color-border)] pt-4">
                <span className="text-brand-gold font-serif text-3xl font-bold"><AnimatedCounter endValue="15+" /></span>
                <span className="text-[var(--color-text-muted)] text-[10px] block mt-1 uppercase tracking-wider">{isAr ? 'مشاريع مجتمعية مكتملة' : 'Completed Community Projects'}</span>
              </div>
            </div>
            <div className="lg:col-span-8 scroll-stack-container">
              {philanthropyVideos.map((v, idx) => (
                <InlineVideoCard
                  key={v.id}
                  cardId={`csr-${v.id}`}
                  video={v}
                  playingCardId={playingCardId}
                  setPlayingCardId={setPlayingCardId}
                  isLarge={true}
                  className="scroll-stack-card"
                  lang={lang}
                />
              ))}
            </div>
          </div>

          {/* Chapter 2: Sustainability */}
          <div id="chapter-sustainability" data-chapter="sustainability" className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-32 items-start">
            <div className="lg:col-span-4 sticky top-[120px] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-8 rounded-lg backdrop-blur-md">
              <span className="text-brand-gold text-[10px] uppercase font-bold tracking-widest block mb-2">{isAr ? 'الفصل الثاني' : 'CHAPTER TWO'}</span>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)] mb-4">{isAr ? 'الاستدامة والبيئة' : 'Sustainability & Operations'}</h3>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-6">
                {isAr ? 'نلتزم بالممارسات الصديقة للبيئة في مكان عملنا وتقليل الانبعاثات الكربونية من خلال التحول الرقمي الكامل لخدماتنا.' : 'Commitment to eco-friendly practices within our workplace, paperless document workflows, and stress management seminars.'}
              </p>
              <div className="border-t border-[var(--color-border)] pt-4">
                <span className="text-brand-gold font-serif text-3xl font-bold"><AnimatedCounter endValue="100%" /></span>
                <span className="text-[var(--color-text-muted)] text-[10px] block mt-1 uppercase tracking-wider">{isAr ? 'سير عمل رقمي بالكامل' : 'Paperless & Green Audits'}</span>
              </div>
            </div>
            <div className="lg:col-span-8 scroll-stack-container">
              {sustainabilityVideos.map((v, idx) => (
                <InlineVideoCard
                  key={v.id}
                  cardId={`csr-${v.id}`}
                  video={v}
                  playingCardId={playingCardId}
                  setPlayingCardId={setPlayingCardId}
                  isLarge={true}
                  className="scroll-stack-card"
                  lang={lang}
                />
              ))}
            </div>
          </div>

          {/* Chapter 3: Empowerment */}
          <div id="chapter-empowerment" data-chapter="empowerment" className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-start">
            <div className="lg:col-span-4 sticky top-[120px] bg-[var(--color-bg-card)] border border-[var(--color-border)] p-8 rounded-lg backdrop-blur-md">
              <span className="text-brand-gold text-[10px] uppercase font-bold tracking-widest block mb-2">{isAr ? 'الفصل الثالث' : 'CHAPTER THREE'}</span>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)] mb-4">{isAr ? 'التمكين والدعم القانوني' : 'Empowerment & Education'}</h3>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-6">
                {isAr ? 'نعزز نشر المعرفة القانونية ودعم أصحاب المشاريع الناشئة والشركات الصغيرة من خلال جلسات استشارية مجانية.' : 'Fostering knowledge sharing, legal education scholarships, and pro-bono counsel for small business owners.'}
              </p>
              <div className="border-t border-[var(--color-border)] pt-4">
                <span className="text-brand-gold font-serif text-3xl font-bold"><AnimatedCounter endValue="250+" /></span>
                <span className="text-[var(--color-text-muted)] text-[10px] block mt-1 uppercase tracking-wider">{isAr ? 'ساعة استشارة مجانية سنوية' : 'Pro-Bono Hours Granted Annually'}</span>
              </div>
            </div>
            <div className="lg:col-span-8 scroll-stack-container">
              {empowermentVideos.map((v, idx) => (
                <InlineVideoCard
                  key={v.id}
                  cardId={`csr-${v.id}`}
                  video={v}
                  playingCardId={playingCardId}
                  setPlayingCardId={setPlayingCardId}
                  isLarge={true}
                  className="scroll-stack-card"
                  lang={lang}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* UN SOCIAL GOALS ALLIANCE */}
      <section className="section bg-[var(--color-bg-surface)] border-b border-[var(--color-border)]" id="csr-unsdg">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Interactive Network */}
            <div className="lg:col-span-6">
              <SustainabilityNetwork />
            </div>

            {/* Right Column: Initiatives Content */}
            <div className="lg:col-span-6">
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">
                {isAr ? 'التحالف والامتثال التنظيمي' : 'UN SDG ALIGNMENT'}
              </span>
              <h2 className="text-3xl font-heading font-bold text-[var(--color-text)] mb-6">
                {isAr ? 'مواءمة سياساتنا مع المعايير والمسؤولية البيئية' : 'UN Social Goals Alliance'}
              </h2>
              <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-6">
                {isAr
                  ? 'نحرص في مجموعة لوجيكال على مواءمة استراتيجياتنا وخدماتنا المهنية مع مؤشرات التنمية المستدامة للأمم المتحدة. يشمل ذلك تقديم استشارات مجانية للمشاريع الصغيرة، والحد من الاستهلاك الورقي، وترسيخ بيئة عمل صحية وآمنة تدعم السلامة والنمو.'
                  : 'At Lawgical Group, we align our corporate parameters with the United Nations Sustainable Development Goals. We extend pro bono aid to micro-enterprises, secure eco-friendly workplace practices, and operate fully digital paperless contract setups.'}
              </p>
              <div className="flex flex-col gap-3">
                {[
                  { labelEn: 'Pro Bono setup assistance for micro-retailers', labelAr: 'مساعدة مجانية في تأسيس المشاريع متناهية الصغر' },
                  { labelEn: '100% paperless document workflow audit', labelAr: 'سير عمل رقمي متكامل بنسبة 100٪ خالي من الأوراق' },
                  { labelEn: 'Wellness support & health workshops for employees', labelAr: 'ورش عمل صحية متواصلة ودعم نفسي للموظفين' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 items-center">
                    <span className="text-brand-gold text-xs">✦</span>
                    <span className="text-xs text-[var(--color-text-muted)]">{isAr ? item.labelAr : item.labelEn}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function GlobalCollaborationMap() {
  const cx = 250;
  const cy = 150;

  const pins = [
    { id: 'dubai', name: 'Dubai HQ', x: cx, y: cy, label: '📍 Dubai' },
    { id: 'london', name: 'London Desk', x: 180, y: 90, label: 'London' },
    { id: 'newyork', name: 'New York Desk', x: 80, y: 110, label: 'New York' },
    { id: 'singapore', name: 'Singapore Desk', x: 360, y: 195, label: 'Singapore' },
    { id: 'mumbai', name: 'Mumbai Desk', x: 310, y: 160, label: 'Mumbai' }
  ];

  return (
    <div className="w-full aspect-[5/3] bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-lg relative overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'radial-gradient(var(--color-accent) 1px, transparent 1px)',
        backgroundSize: '16px 16px'
      }}></div>
      
      <svg viewBox="0 0 500 300" className="w-[90%] h-[90%] z-10">
        {pins.slice(1).map((pin) => {
          const midX = (cx + pin.x) / 2;
          const midY = (cy + pin.y) / 2 - 30;
          const pathD = `M ${cx} ${cy} Q ${midX} ${midY} ${pin.x} ${pin.y}`;
          return (
            <g key={pin.id}>
              <path
                d={pathD}
                fill="none"
                stroke="rgba(200, 169, 107, 0.15)"
                strokeWidth="1.5"
              />
              <path
                d={pathD}
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="1.5"
                className="map-route-line"
              />
            </g>
          );
        })}

        <circle cx={cx} cy={cy} r="12" fill="none" stroke="var(--color-accent)" strokeWidth="1" className="pulsing-pin-glow" />
        <circle cx={cx} cy={cy} r="4" fill="var(--color-accent)" />

        {pins.map((pin) => (
          <g key={pin.id}>
            {pin.id !== 'dubai' && (
              <>
                <circle cx={pin.x} cy={pin.y} r="8" fill="none" stroke="var(--color-accent)" strokeWidth="0.8" className="pulsing-pin-glow" />
                <circle cx={pin.x} cy={pin.y} r="2.5" fill="var(--color-accent)" />
              </>
            )}
            <text
              x={pin.x}
              y={pin.y - 10}
              textAnchor="middle"
              fill={pin.id === 'dubai' ? 'var(--color-accent)' : 'var(--color-text-muted)'}
              fontSize="7"
              fontWeight="bold"
              letterSpacing="0.05em"
              className="font-body"
            >
              {pin.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function LLAPage({ lang }) {
  const isAr = lang === 'ar';
  const isZh = lang === 'zh';
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', country: '', message: '' });
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [expandedRegion, setExpandedRegion] = useState(null);

  const trackerSections = [
    { id: 'lla-hero', labelEn: 'Global Initiative', labelAr: 'المبادرة العالمية', labelZh: '全球协作倡议' },
    { id: 'lla-network', labelEn: 'Global Network', labelAr: 'الشبكة العالمية', labelZh: '全球协作网络' },
    { id: 'lla-leadership', labelEn: 'LLA Counsel', labelAr: 'مجلس الإدارة', labelZh: 'LLA理事会' },
    { id: 'lla-collaboration', labelEn: 'Global Map', labelAr: 'خريطة التعاون', labelZh: '全球合作版图' },
    { id: 'lla-form', labelEn: 'Partnership Registration', labelAr: 'طلب العضوية', labelZh: '合伙人注册' }
  ];

  const regions = [
    {
      id: 'gcc',
      titleEn: 'GCC Desk',
      titleAr: 'مكتب دول مجلس التعاون الخليجي',
      titleZh: '海合会（GCC）业务部',
      tagEn: 'Regional Headquarters',
      tagAr: 'المقر الإقليمي الرئيسي',
      tagZh: '区域总部',
      lead: isAr ? 'د. طارق المنصور' : (isZh ? '塔里克·阿尔·曼苏尔 博士' : 'Dr. Tariq Al Mansoor'),
      descEn: 'Centrally based in Dubai. Oversees and directs pre-litigation notifications, civil execution enforcement, and asset tracking files across the UAE, KSA, Oman, Qatar, Kuwait, and Bahrain.',
      descAr: 'يقع مقره في دبي. يشرف ويوجه إخطارات ما قبل التقاضي، وتدابير التنفيذ المدني، وملفات تتبع الأصول في الإمارات، السعودية، عمان، قطر، الكويت، والبحرين.',
      descZh: '设于阿联酋迪拜总部。负责监督和指导阿联酋、沙特阿拉伯、阿曼、卡塔尔、科威特和巴林等海合会成员国的诉前通知、民事执行及资产追踪等事宜。',
      connections: isAr ? ['أوروبا', 'آسيا والمحيط الهادئ', 'الأمريكيتين'] : (isZh ? ['欧洲', '亚太', '美洲'] : ['Europe', 'Asia Pacific', 'Americas'])
    },
    {
      id: 'europe',
      titleEn: 'Europe Desk',
      titleAr: 'مكتب أوروبا والشريك الدولي',
      titleZh: '欧洲业务部',
      tagEn: 'Cross-Border Enforcement',
      tagAr: 'إنفاذ القانون عابر الحدود',
      tagZh: '跨境执行',
      lead: isAr ? 'إليزابيث ستيرلينغ' : (isZh ? '伊丽莎白·斯特林' : 'Elizabeth Sterling'),
      descEn: 'Liaison office operating in London & Paris. Coordinates transnational asset recoveries, financial compliance advisory, and multi-jurisdictional enforcement treaties between European bodies and GCC jurisdictions.',
      descAr: 'مكتب اتصال ينشط في لندن وباريس. ينسق استرداد الأصول عبر الحدود، والاستشارات المالية، ومعاهدات الإنفاذ بين الهيئات الأوروبية والجهات القضائية في الخليج.',
      descZh: '设于英国伦敦及法国巴黎的联络办公室。协调欧洲机构与海合会司法管辖区之间的跨国资产收回、金融合规咨询以及多司法管辖区执行协定。',
      connections: isAr ? ['مجلس التعاون الخليجي', 'الأمريكيتين'] : (isZh ? ['海合会', '美洲'] : ['GCC', 'Americas'])
    },
    {
      id: 'asia',
      titleEn: 'Asia Pacific Desk',
      titleAr: 'مكتب آسيا والمحيط الهادئ',
      titleZh: '亚太业务部',
      tagEn: 'Trade & Maritime Commerce',
      tagAr: 'التجارة والنقل البحري',
      tagZh: '贸易与海事商业',
      lead: isAr ? 'كنجي تاناكا' : (isZh ? '田中健二' : 'Kenji Tanaka'),
      descEn: 'Centered in Singapore & Mumbai. Focuses on joint venture advisory, commercial contract breaches, maritime cargo claims, and trade finance default recovery across East and South Asia.',
      descAr: 'يرتكز في سنغافورة ومومباي. يركز على استشارات المشاريع المشتركة، وخرق العقود التجارية، ومطالبات الشحن البحري، وتحصيل تعثر التمويل التجاري في شرق وجنوب آسيا.',
      descZh: '以新加坡和印度孟买为中心。重点处理东亚及南亚地区的合资企业咨询、商事合同违约、海事货运索赔以及贸易融资违约收回。',
      connections: isAr ? ['مجلس التعاون الخليجي', 'أوروبا'] : (isZh ? ['海合会', '欧洲'] : ['GCC', 'Europe'])
    },
    {
      id: 'americas',
      titleEn: 'Americas Desk',
      titleAr: 'مكتب الأمريكيتين والامتثال',
      titleZh: '美洲业务部',
      tagEn: 'Corporate Setup & Compliance',
      tagAr: 'تأسيس الشركات والامتثال',
      tagZh: '企业设立与合规',
      lead: isAr ? 'ماركوس فانس' : (isZh ? '马库斯·凡斯' : 'Marcus Vance'),
      descEn: 'Partner liaison based in New York. Facilitates international corporate setup, ADR dispute management, enforcement of international arbitration rewards, and US-GCC regulatory compliance audits.',
      descAr: 'شريك اتصال مقره نيويورك. يسهل التأسيس الدولي للشركات، وإدارة منازعات التحكيم البديلة، وإنفاذ أحكام التحكيم الدولية، ومراجعات الامتثال التنظيمي.',
      descZh: '设于美国纽约的联络处。协助国际企业设立、替代争议解决（ADR）管理、国际仲裁裁决执行以及美湾-海合会监管合规审计。',
      connections: isAr ? ['مجلس التعاون الخليجي', 'أوروبا'] : (isZh ? ['海合会', '欧洲'] : ['GCC', 'Europe'])
    }
  ];

  const regionNodes = [
    { id: 'gcc', label: isZh ? '海合会业务部' : (isAr ? 'مكتب الخليج' : 'GCC Desk'), x: 420, y: 220 },
    { id: 'europe', label: isZh ? '欧洲业务部' : (isAr ? 'مكتب أوروبا' : 'Europe Desk'), x: 270, y: 130 },
    { id: 'asia', label: isZh ? '亚太业务部' : (isAr ? 'مكتب آسيا' : 'Asia Pacific'), x: 480, y: 180 },
    { id: 'americas', label: isZh ? '美洲业务部' : (isAr ? 'مكتب الأمريكيتين' : 'Americas Desk'), x: 120, y: 180 }
  ];

  const lines = [
    { from: 'gcc', to: 'europe' },
    { from: 'gcc', to: 'asia' },
    { from: 'gcc', to: 'americas' },
    { from: 'europe', to: 'americas' },
    { from: 'europe', to: 'asia' }
  ];

    const leaders = [
    {
      name: isAr ? 'د. عيسى النعيمي' : (isZh ? '埃萨·阿尔·努艾米 博士' : 'Dr. Essa Al Nuaimi'),
      role: isAr ? 'شريك ومحامي إماراتي' : (isZh ? '合伙人及阿联酋出庭律师' : 'Partner & UAE Advocate'),
      desc: isAr 
        ? 'متخصص في التقاضي التجاري والمدني بخبرة تزيد عن 30 عاماً.'
        : (isZh 
            ? '商业及民事诉讼领域专家，拥有 30 多年代表客户并在法庭上维护其利益的经验。'
            : 'Specializes in commercial and civil litigation with over 30 years of experience.'),
      img: '/images/portraits/essa-al-nuaimi.png'
    },
    {
      name: isAr ? 'فاطمة سلام' : (isZh ? '法蒂玛·萨拉姆' : 'Fathima Salam'),
      role: isAr ? 'مدير العمليات' : (isZh ? '运营总监' : 'Head of Operations'),
      desc: isAr
        ? 'خبرة تزيد عن 14 عاماً في القطاع المصرفي وإدارة الديون.'
        : (isZh
            ? '在阿联酋银行、法律及债务管理领域拥有 14 年的丰富经验。'
            : '14 years of extensive experience in Banking, Legal, and Debt Management sectors.'),
      img: '/images/portraits/fathima-salam.png'
    },
    {
      name: isAr ? 'عبدالرحمن بركات' : (isZh ? '阿卜杜勒·拉赫曼·巴拉卡特' : 'AbdelRehman Atef Barakat'),
      role: isAr ? 'مسؤول تحصيل الديون' : (isZh ? '债务收回主任' : 'Collection Officer'),
      desc: isAr
        ? 'متخصص في التفاوض وتحصيل الديون بطرق استراتيجية.'
        : (isZh
            ? '精通阿拉伯语与英语，擅长实施战略性债务催收，并通过实地走访与客户直接沟通。'
            : 'Skilled debt collection officer from Egypt, excelling in strategic debt recovery and client negotiation.'),
      img: '/images/portraits/abdelrehman-barakat.png'
    }
  ];

  const T = {
    en: {
      eyebrow: 'SUCCESSFUL COLLABORATION',
      title: 'LLA - Lawgical Legal Association',
      desc: 'LLA - Lawgical Legal Association is an initiative of the Lawgical Group wherein we are associated with experts (Lawyers, Corporate Legal Consultants, Collection Specialists, and Counsels) around the globe in over 130 countries.',
      netEyebrow: 'LLA GLOBAL NETWORK',
      netTitle: 'Continental Knowledge Desks',
      leadLabel: 'Lead Coordinator:',
      connLabel: 'Connected Global Desks:',
      leadEyebrow: 'LLA LEADERSHIP COUNCIL',
      leadTitle: 'Steering Council & Liaison Officers',
      collEyebrow: 'LLA Global Collaboration',
      collTitle: 'Premium Global Collaboration Network',
      collDesc: 'We operate direct, real-time collaboration channels between global legal desks and local enforcement offices. This enables seamless, cross-border execution of civil awards and asset recovery.',
      statCountries: 'Countries',
      statFirms: 'Partner Firms',
      statCoord: 'Coordination',
      statRecovery: 'Recovery Support',
      exploreBtn: 'Explore Global Network',
      registerEyebrow: 'Empowering Global Business',
      registerTitle: 'Empowering Global Business through Legal Expertise',
      registerDesc1: 'The United Arab Emirates (UAE) has emerged as a global business hub, attracting investors and entrepreneurs from around the world. At Lawgical Group through Lawgical Legal Association (LLA), we operate a vast network of experts in over 130 countries.',
      registerDesc2: 'By partnering with us, SMEs and Large Corporates can access a strong and seamless suite of services, paving the way ahead, LEGALLY, and diversifying their sources of revenue to new markets.',
      formHeader: 'Register today',
      formDesc: 'Join our global network of legal partners.',
      successHeader: 'Registration Submitted',
      successDesc: 'We will review your submission and contact you shortly.',
      labelName: 'Full Name',
      labelEmail: 'Email Address',
      labelCompany: 'Company / Firm',
      labelCountry: 'Country',
      submitBtn: 'Submit Application'
    },
    ar: {
      eyebrow: 'التعاون الدولي',
      title: 'جمعية لوجيكال القانونية (LLA)',
      desc: 'جمعية لوجيكال القانونية هي مبادرة من مجموعة لوجيكال حيث نرتبط بالخبير (محامون، مستشارون قانونيون للشركات، أخصائيو تحصيل ومستشارون) حول العالم في أكثر من 130 دولة.',
      netEyebrow: 'مكاتب التنسيق العالمية',
      netTitle: 'تكامل قانوني عابر للقارات',
      leadLabel: 'المنسق الرئيسي:',
      connLabel: 'المكاتب الشريكة:',
      leadEyebrow: 'مجلس جمعية لوجيكال',
      leadTitle: 'شراكات قانونية بإشراف خبراء',
      collEyebrow: 'تكامل وتحصيل عابر للحدود',
      collTitle: 'شبكة إنفاذ قانونية سريعة وعابرة للحدود',
      collDesc: 'من خلال ربط مكاتب التنسيق والمحاماة الشريكة حول العالم، نقدم خدمات إنفاذ قانونية وأوامر حجز عابرة للحدود بسرعة وسلاسة تامة لحماية حقوق عملائنا المالية.',
      statCountries: 'دولة شريكة نشطة',
      statFirms: 'شركة قانونية شريكة',
      statCoord: 'تنسيق على مدار الساعة',
      statRecovery: 'معدل نجاح الدعم والاسترداد',
      exploreBtn: 'استكشف الشبكة العالمية',
      registerEyebrow: 'تمكين الأعمال العالمية',
      registerTitle: 'تمكين الأعمال التجارية العالمية من خلال الخبرة القانونية',
      registerDesc1: 'برزت دولة الإمارات العربية المتحدة كمركز أعمال عالمي، حيث تجتذب المستثمرين ورواد الأعمال من جميع أنحاء العالم. ومن خلال جمعية لوجيكال القانونية (LLA)، ندير شبكة واسعة من الخبرة في أكثر من 130 دولة.',
      registerDesc2: 'من خلال الشراكة معنا، يمكن للمؤسسات والشركات الكبيرة الوصول إلى خدمات قوية وسلسة، مما يمهد الطريق للمستقبل قانونياً وينوع مصادر إيراداتهم إلى أسواق جديدة.',
      formHeader: 'سجل اهتمامك اليوم',
      formDesc: 'انضم إلى شبكتنا العالمية من الشركاء القانونيين.',
      successHeader: 'شكراً لتسجيلك',
      successDesc: 'سنقوم بمراجعة طلبك والتواصل معك قريباً.',
      labelName: 'الاسم بالكامل',
      labelEmail: 'البريد الإلكتروني',
      labelCompany: 'الشركة / جهة العمل',
      labelCountry: 'الدولة',
      submitBtn: 'تقديم الطلب'
    },
    zh: {
      eyebrow: '跨国法律协作',
      title: 'LLA - 罗杰法律联盟',
      desc: 'LLA 罗杰法律联盟是由 Lawgical Group（罗杰顾问集团）发起的国际法律协作倡议。我们与全球 130 多个国家的各领域专家（包括执业律师、公司法律顾问、债务催收专家及法律顾问）建立了紧密的合作伙伴关系。',
      netEyebrow: 'LLA 全球协作网络',
      netTitle: '全球各大洲业务部',
      leadLabel: '首席协调官:',
      connLabel: '对接全球工作组:',
      leadEyebrow: 'LLA 领导委员会',
      leadTitle: '指导委员会与联络官员',
      collEyebrow: 'LLA 全球业务协同',
      collTitle: '高质效的全球协作网络',
      collDesc: '我们在全球法律服务台与本地执行机构之间建立并运营直接、实时的协作渠道，实现民事判决的无缝跨境执行和资产回收。',
      statCountries: '协作覆盖国家',
      statFirms: '合作伙伴事务所',
      statCoord: '跨时区高效协作',
      statRecovery: '执行与回收支持率',
      exploreBtn: '探索全球合作网络',
      registerEyebrow: '赋能全球商务',
      registerTitle: '以法律专业知识赋能全球商业发展',
      registerDesc1: '阿拉伯联合酋长国（阿联酋）已成为全球商业枢纽，吸引着世界各地的投资者和创业者。在 Lawgical Group，我们通过 LLA 罗杰法律联盟在超过 130 个国家运营着广泛的专家合作网络。',
      registerDesc2: '通过与我们合作，中小企业和大型集团可以获得强大而无缝的法律和业务支持，合法合规地为未来发展铺平道路，并将业务收入来源拓展到新市场。',
      formHeader: '即刻注册加入',
      formDesc: '加入我们的全球法律合作伙伴网络。',
      successHeader: '注册信息已提交',
      successDesc: '我们将审核您的提交内容，并尽快与您联系。',
      labelName: '完整姓名',
      labelEmail: '电子邮箱',
      labelCompany: '公司 / 律师事务所',
      labelCountry: '所属国家',
      submitBtn: '提交申请'
    }
  }[lang] || {};

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="bg-[var(--color-bg)] text-[var(--color-text)] relative">
      <style>{`
        @keyframes dashMove {
          to {
            stroke-dashoffset: -20;
          }
        }
      `}</style>

      {/* Editorial Header */}
      <section className="section bg-[var(--color-bg-surface)] pt-32 pb-24 border-b border-[var(--color-border)]" id="lla-hero">
        <div className="container text-center max-w-3xl mx-auto">
          <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--color-text)] mb-6">{T.title}</h1>
          <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mb-8"></div>
          <p className="text-[var(--color-text-muted)] text-base md:text-lg leading-relaxed">
            {T.desc}
          </p>
        </div>
      </section>

      {/* LLA Global Network Board */}
      <section className="section bg-[var(--color-bg)] border-b border-[var(--color-border)]" id="lla-network">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.netEyebrow}</span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)]">{T.netTitle}</h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Regional Desk Cards */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {regions.map((region) => {
                const isActive = expandedRegion === region.id;
                const isHovered = hoveredRegion === region.id;
                return (
                  <div 
                    key={region.id}
                    className={`network-desk-card bg-[var(--color-bg-card)] border-[var(--color-border)] text-[var(--color-text)] ${isActive ? 'active' : ''} ${isHovered ? 'border-brand-gold' : ''}`}
                    onClick={() => setExpandedRegion(isActive ? null : region.id)}
                    onMouseEnter={() => setHoveredRegion(region.id)}
                    onMouseLeave={() => setHoveredRegion(null)}
                  >
                    <div className="network-desk-header border-b border-[var(--color-border-light)]">
                      <div>
                        <span className="text-[9px] font-body font-bold text-brand-gold uppercase tracking-wider block mb-1">
                          {isZh ? region.tagZh : (isAr ? region.tagAr : region.tagEn)}
                        </span>
                        <h3 className="text-base font-heading font-bold text-[var(--color-text)]">
                          {isZh ? region.titleZh : (isAr ? region.titleAr : region.titleEn)}
                        </h3>
                      </div>
                      <span className="text-brand-gold text-xs transition-transform duration-300" style={{ transform: isActive ? 'rotate(45deg)' : 'rotate(0deg)' }}>
                        ✚
                      </span>
                    </div>
                    <div className="network-desk-details">
                      <div className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                        <p className="mb-2"><strong className="text-[var(--color-text)]">{T.leadLabel}</strong> {region.lead}</p>
                        <p className="mb-4">{isZh ? region.descZh : (isAr ? region.descAr : region.descEn)}</p>
                        <div className="border-t border-[var(--color-border-light)] pt-3 mt-3">
                          <span className="text-[10px] font-body font-bold text-brand-gold uppercase tracking-wider block mb-2">
                            {T.connLabel}
                          </span>
                          <div className="network-relations-wrap">
                            {region.connections.map(c => (
                              <span key={c} className="network-link-tag bg-[var(--color-bg-card)] border-[var(--color-border)] text-[var(--color-text-faint)]">{c}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interactive Map SVG */}
            <div className="lg:col-span-7 h-[350px]">
              <svg width="100%" height="100%" viewBox="0 0 600 350" className="bg-[var(--color-bg-card)] border border-[var(--color-border)] rounded-lg">
                {/* Lines */}
                {lines.map((line, idx) => {
                  const fromNode = regionNodes.find(n => n.id === line.from);
                  const toNode = regionNodes.find(n => n.id === line.to);
                  const isActive = hoveredRegion === line.from || hoveredRegion === line.to;
                  return (
                    <line
                      key={idx}
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke={isActive ? 'var(--color-accent)' : 'var(--color-border)'}
                      strokeWidth={isActive ? 2 : 1.2}
                      strokeDasharray={isActive ? '5,5' : 'none'}
                      className="transition-all duration-300"
                      style={{
                        filter: isActive ? 'drop-shadow(0 0 6px var(--color-accent))' : 'none',
                        animation: isActive ? 'dashMove 2s linear infinite' : 'none'
                      }}
                    />
                  );
                })}
                
                {/* Nodes */}
                {regionNodes.map(node => {
                  const isActive = hoveredRegion === node.id;
                  return (
                    <g 
                      key={node.id} 
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredRegion(node.id)}
                      onMouseLeave={() => setHoveredRegion(null)}
                      onClick={() => setExpandedRegion(expandedRegion === node.id ? null : node.id)}
                    >
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isActive ? 9 : 6}
                        fill={isActive ? 'var(--color-accent)' : 'var(--color-bg)'}
                        stroke="var(--color-accent)"
                        strokeWidth={2}
                        className="transition-all duration-300"
                      />
                      <text
                        x={node.x}
                        y={node.y - 14}
                        textAnchor="middle"
                        fill={isActive ? 'var(--color-accent)' : 'var(--color-text-muted)'}
                        fontSize="9"
                        fontWeight="700"
                        letterSpacing="0.05em"
                        className="font-body transition-colors duration-300 uppercase"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* LLA Council / Leadership */}
      <section className="section bg-[var(--color-bg-surface)] border-b border-[var(--color-border)]" id="lla-leadership">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.leadEyebrow}</span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[var(--color-text)]">{T.leadTitle}</h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>

          {/* Leaders Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leaders.map((leader, index) => (
              <div key={index} className="bg-[var(--color-bg-card)] border border-[var(--color-border)] p-6 rounded-lg text-center hover:border-brand-gold transition-colors">
                <img 
                  src={leader.img} 
                  alt={leader.name} 
                  className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-brand-gold/30 mb-4" 
                />
                <h3 className="text-base font-heading font-bold text-[var(--color-text)] mb-1">{leader.name}</h3>
                <span className="text-[10px] text-brand-gold font-body uppercase font-semibold block mb-3">{leader.role}</span>
                <p className="text-[var(--color-text-muted)] text-xs leading-relaxed">{leader.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LLA Global Collaboration Connection Map Section */}
      <section className="section bg-[var(--color-bg)] border-b border-[var(--color-border)]" id="lla-collaboration">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: World Map */}
            <div className="lg:col-span-6">
              <GlobalCollaborationMap lang={lang} />
            </div>

            {/* Right Column: Statistics & Content */}
            <div className="lg:col-span-6">
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">
                {T.collEyebrow}
              </span>
              <h2 className="text-3xl font-heading font-bold text-[var(--color-text)] mb-6">
                {T.collTitle}
              </h2>
              <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-8">
                {T.collDesc}
              </p>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="stat-node">
                  <div className="text-2xl md:text-3xl font-heading font-bold text-brand-gold">
                    <AnimatedCounter endValue="42" />
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mt-1">{T.statCountries}</div>
                </div>
                <div className="stat-node">
                  <div className="text-2xl md:text-3xl font-heading font-bold text-brand-gold">
                    <AnimatedCounter endValue="300+" />
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mt-1">{T.statFirms}</div>
                </div>
                <div className="stat-node">
                  <div className="text-2xl md:text-3xl font-heading font-bold text-brand-gold">
                    24/7
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mt-1">{T.statCoord}</div>
                </div>
                <div className="stat-node">
                  <div className="text-2xl md:text-3xl font-heading font-bold text-brand-gold">
                    <AnimatedCounter endValue="98%" />
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] mt-1">{T.statRecovery}</div>
                </div>
              </div>

              {/* Shine Sweep Button CTA */}
              <button 
                className="btn btn-primary bg-brand-gold text-brand-navy hover:bg-brand-gold/90 px-8 py-3 font-bold text-xs tracking-wider uppercase shine-sweep-btn"
                onClick={() => onNav('contact')}
              >
                {T.exploreBtn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LLA Register Form */}
      <section className="section bg-[var(--color-bg-surface)]" id="lla-form">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
            <div className="lg:col-span-6">
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.registerEyebrow}</span>
              <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-[var(--color-text)]">{T.registerTitle}</h2>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed mb-4">
                {T.registerDesc1}
              </p>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
                {T.registerDesc2}
              </p>
            </div>
            
            <div className="lg:col-span-6 bg-[var(--color-bg-card)] border border-[var(--color-border)] p-8 rounded-lg">
              <h3 className="text-xl font-heading font-bold text-[var(--color-text)] mb-2">{T.formHeader}</h3>
              <p className="text-xs text-[var(--color-text-muted)] mb-6">{T.formDesc}</p>
              
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-brand-gold text-4xl mb-4">✓</div>
                  <h4 className="text-lg font-heading font-bold text-[var(--color-text)] mb-2">{T.successHeader}</h4>
                  <p className="text-[var(--color-text-muted)] text-xs">{T.successDesc}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="flex flex-col gap-4 mb-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-[var(--color-text-muted)] font-bold" htmlFor="lla-name">{T.labelName}</label>
                      <input id="lla-name" className="form-input bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg p-2.5 text-xs text-[var(--color-text)] focus:border-brand-gold outline-none" type="text" required value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-[var(--color-text-muted)] font-bold" htmlFor="lla-email">{T.labelEmail}</label>
                      <input id="lla-email" className="form-input bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg p-2.5 text-xs text-[var(--color-text)] focus:border-brand-gold outline-none" type="email" required value={form.email} onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-[var(--color-text-muted)] font-bold" htmlFor="lla-company">{T.labelCompany}</label>
                      <input id="lla-company" className="form-input bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg p-2.5 text-xs text-[var(--color-text)] focus:border-brand-gold outline-none" type="text" required value={form.company} onChange={(e) => setForm(f => ({ ...f, company: e.target.value }))} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] uppercase tracking-wider text-[var(--color-text-muted)] font-bold" htmlFor="lla-country">{T.labelCountry}</label>
                      <input id="lla-country" className="form-input bg-[var(--color-bg)] border border-[var(--color-border)] rounded-lg p-2.5 text-xs text-[var(--color-text)] focus:border-brand-gold outline-none" type="text" required value={form.country} onChange={(e) => setForm(f => ({ ...f, country: e.target.value }))} />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy w-full py-2.5 text-xs font-bold uppercase tracking-wider">{T.submitBtn}</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}






