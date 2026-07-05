import PremiumIndustries from '@/components/sections/PremiumIndustries';
import ClientStories from '@/components/sections/ClientStories';
import CorporatePartnerEcosystem from '@/components/sections/CorporatePartnerEcosystem';
import CSRShowcase from '@/components/sections/CSRShowcase';
import { PRACTICE_PREVIEWS } from '@/lib/data';
import React, { useState, useEffect, useRef } from 'react';
// Home page — premium sequential loading screen, shuffle hero, metrics, image reveal cards
// Exports: HomePage

const HERO_PRACTICES = {
  en: [
    'Corporate & Commercial Law',
    'Mergers & Acquisitions',
    'Employment & Labour Law',
    'Commercial Litigation',
    'Real Estate & Property Law',
    'Banking & Finance Law'
  ],
  ar: [
    'قانون الشركات والتجارة',
    'الدمج والاستحواذ',
    'قانون العمل والتوظيف',
    'التقاضي التجاري',
    'قانون العقارات والملكية',
    'قانون المصارف والتمويل'
  ]
};

// LoadingScreen component lifted to law-main.jsx

function ShuffleText({ text, duration = 850, active = true }) {
  const [displayText, setDisplayText] = useState(text);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789%@#$*&+-=_';

  useEffect(() => {
    if (!active) {
      setDisplayText(text);
      return;
    }
    
    let startTimestamp = null;
    const finalLength = text.length;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);

      if (progress < 1) {
        const shuffled = text.split('').map((char, index) => {
          if (char === ' ' || char === '\n') return char;
          const charProgress = index / finalLength;
          if (charProgress < progress) {
            return char; 
          }
          return chars[Math.floor(Math.random() * chars.length)];
        }).join('');
        setDisplayText(shuffled);
        requestAnimationFrame(step);
      } else {
        setDisplayText(text);
      }
    };
    requestAnimationFrame(step);
  }, [text, duration, active]);

  return <span>{displayText}</span>;
}

function RotatingPracticeArea({ activeIndex, list }) {
  return (
    <span className="text-brand-gold">
      <ShuffleText text={list[activeIndex]} />
    </span>
  );
}

function ScalesCanvas() {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const animRef = useRef(null);
  
  const swayAmp = useRef(1);
  const hoverGlow = useRef(0);
  const shimmerActive = useRef(false);
  const shimmerProgress = useRef(0);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = canvas.width = 400;
    let height = canvas.height = 400;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left - width / 2;
      const y = e.clientY - rect.top - height / 2;
      const targetX = (x / (width / 2)) * 0.04;
      const targetY = (y / (height / 2)) * 0.04;
      mouseRef.current.targetX = Math.max(-0.04, Math.min(0.04, targetX));
      mouseRef.current.targetY = Math.max(-0.04, Math.min(0.04, targetY));
    };

    const handleMouseEnter = () => {
      isHoveredRef.current = true;
      shimmerActive.current = true;
      shimmerProgress.current = 0;
    };

    const handleMouseLeave = () => {
      isHoveredRef.current = false;
    };

    const container = canvas.parentElement;
    if (container) {
      container.addEventListener('mouseenter', handleMouseEnter);
      container.addEventListener('mouseleave', handleMouseLeave);
      container.addEventListener('mousemove', handleMouseMove);
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      const time = performance.now();
      
      if (isHoveredRef.current) {
        swayAmp.current += (0 - swayAmp.current) * 0.08;
        hoverGlow.current += (1 - hoverGlow.current) * 0.08;
      } else {
        swayAmp.current += (1 - swayAmp.current) * 0.08;
        hoverGlow.current += (0 - hoverGlow.current) * 0.08;
      }

      const sway = Math.sin((time * 2 * Math.PI) / 2500) * 0.04 * swayAmp.current;
      const tiltRad = sway;

      if (glowRef.current) {
        const opacity = 0.05 + hoverGlow.current * 0.15 + (shimmerActive.current ? Math.sin(shimmerProgress.current * Math.PI) * 0.1 : 0);
        const scale = 1.0 + hoverGlow.current * 0.2;
        glowRef.current.style.opacity = opacity;
        glowRef.current.style.transform = `scale(${scale})`;
      }

      const cx = width / 2;
      const cy = height / 2 + 15;
      const zoom = 1.15;

      const rx = 0.15 + Math.sin(time * 0.0015) * 0.03 + mouseRef.current.y;
      const ry = Math.sin(time * 0.002) * 0.08 + mouseRef.current.x;

      const project = (x, y, z) => {
        let x1 = x * Math.cos(ry) - z * Math.sin(ry);
        let z1 = x * Math.sin(ry) + z * Math.cos(ry);
        let y2 = y * Math.cos(rx) - z1 * Math.sin(rx);
        let z2 = y * Math.sin(rx) + z1 * Math.cos(rx);
        
        const fov = 400;
        const scale = fov / (fov + z2);
        return {
          x: cx + x1 * scale * zoom,
          y: cy + y2 * scale * zoom,
          z: z2
        };
      };

      const drawLine = (p1, p2, color, w) => {
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = color;
        ctx.lineWidth = w;
        ctx.stroke();
      };

      const drawNode = (p, r, color) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, 2 * Math.PI);
        ctx.fillStyle = color;
        ctx.fill();
      };

      const isLightMode = document.documentElement.classList.contains('light-mode');
      const r_val = isLightMode ? 145 : 200;
      const g_val = isLightMode ? 111 : 169;
      const b_val = isLightMode ? 46 : 107;
      const goldColor = `rgba(${r_val}, ${g_val}, ${b_val}, ${0.45 + hoverGlow.current * 0.35})`;
      const brightGoldColor = isLightMode ? `rgba(115, 83, 26, ${0.8 + hoverGlow.current * 0.2})` : `rgba(230, 205, 150, ${0.8 + hoverGlow.current * 0.2})`;
      const lineWeight = 1.0 + hoverGlow.current * 0.8;

      const topPillar = project(0, -90, 0);
      const bottomPillar = project(0, 95, 0);
      drawLine(topPillar, bottomPillar, goldColor, lineWeight * 1.5);

      const midSphere1 = project(0, -90, 0);
      drawNode(midSphere1, 5.5 + hoverGlow.current * 2, brightGoldColor);
      const midSphere2 = project(0, 0, 0);
      drawNode(midSphere2, 4.5, goldColor);

      const basePointsTop = [];
      const basePointsBottom = [];
      const baseSides = 8;
      for (let i = 0; i < baseSides; i++) {
        const angle = (i * 2 * Math.PI) / baseSides;
        basePointsTop.push(project(24 * Math.cos(angle), 95, 24 * Math.sin(angle)));
        basePointsBottom.push(project(32 * Math.cos(angle), 115, 32 * Math.sin(angle)));
      }
      
      for (let i = 0; i < baseSides; i++) {
        const next = (i + 1) % baseSides;
        drawLine(basePointsTop[i], basePointsTop[next], goldColor, lineWeight);
        drawLine(basePointsBottom[i], basePointsBottom[next], goldColor, lineWeight);
        drawLine(basePointsTop[i], basePointsBottom[i], goldColor, lineWeight * 0.8);
      }

      const beamHalfLength = 100;
      const leftTipX = -beamHalfLength * Math.cos(tiltRad);
      const leftTipY = -90 + beamHalfLength * Math.sin(tiltRad);
      const rightTipX = beamHalfLength * Math.cos(tiltRad);
      const rightTipY = -90 - beamHalfLength * Math.sin(tiltRad);

      const leftPivot = project(leftTipX, leftTipY, 0);
      const rightPivot = project(rightTipX, rightTipY, 0);
      drawLine(leftPivot, rightPivot, goldColor, lineWeight * 2);
      
      const pointerTip = project(0, -115 - sway * 0.2, 0);
      drawLine(topPillar, pointerTip, brightGoldColor, lineWeight);

      const leftPanCy = leftTipY + 75;
      const leftPanCenter = project(leftTipX, leftPanCy, 0);
      drawLine(leftPivot, leftPanCenter, isLightMode ? `rgba(145, 111, 46, 0.15)` : `rgba(200, 169, 107, 0.15)`, 0.5);

      const panRadius = 24;
      const panPointsLeft = [];
      const numPanSides = 8;
      for (let i = 0; i < numPanSides; i++) {
        const angle = (i * 2 * Math.PI) / numPanSides;
        panPointsLeft.push(project(leftTipX + panRadius * Math.cos(angle), leftPanCy, panRadius * Math.sin(angle)));
      }

      drawLine(leftPivot, panPointsLeft[0], goldColor, lineWeight * 0.6);
      drawLine(leftPivot, panPointsLeft[3], goldColor, lineWeight * 0.6);
      drawLine(leftPivot, panPointsLeft[5], goldColor, lineWeight * 0.6);

      for (let i = 0; i < numPanSides; i++) {
        const next = (i + 1) % numPanSides;
        drawLine(panPointsLeft[i], panPointsLeft[next], goldColor, lineWeight);
      }
      
      const rightPanCy = rightTipY + 75;
      const rightPanCenter = project(rightTipX, rightPanCy, 0);
      drawLine(rightPivot, rightPanCenter, isLightMode ? `rgba(145, 111, 46, 0.15)` : `rgba(200, 169, 107, 0.15)`, 0.5);

      const panPointsRight = [];
      for (let i = 0; i < numPanSides; i++) {
        const angle = (i * 2 * Math.PI) / numPanSides;
        panPointsRight.push(project(rightTipX + panRadius * Math.cos(angle), rightPanCy, panRadius * Math.sin(angle)));
      }

      drawLine(rightPivot, panPointsRight[0], goldColor, lineWeight * 0.6);
      drawLine(rightPivot, panPointsRight[3], goldColor, lineWeight * 0.6);
      drawLine(rightPivot, panPointsRight[5], goldColor, lineWeight * 0.6);

      for (let i = 0; i < numPanSides; i++) {
        const next = (i + 1) % numPanSides;
        drawLine(panPointsRight[i], panPointsRight[next], goldColor, lineWeight);
      }

      if (shimmerActive.current) {
        shimmerProgress.current += 0.03;
        if (shimmerProgress.current > 1) {
          shimmerProgress.current = 1;
          shimmerActive.current = false;
        }

        const shimmerX = leftTipX + (rightTipX - leftTipX) * shimmerProgress.current;
        const shimmerY = leftTipY + (rightTipY - leftTipY) * shimmerProgress.current;
        const shimmerPt = project(shimmerX, shimmerY, 0);

        ctx.beginPath();
        const shimmerGrad = ctx.createRadialGradient(shimmerPt.x, shimmerPt.y, 0, shimmerPt.x, shimmerPt.y, 20);
        shimmerGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        shimmerGrad.addColorStop(0.3, isLightMode ? 'rgba(145, 111, 46, 0.6)' : 'rgba(230, 205, 150, 0.6)');
        shimmerGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = shimmerGrad;
        ctx.arc(shimmerPt.x, shimmerPt.y, 20, 0, 2 * Math.PI);
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (container) {
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
        container.removeEventListener('mousemove', handleMouseMove);
      }
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <div className="scales-canvas-container relative w-full h-full flex items-center justify-center cursor-pointer">
      <canvas ref={canvasRef} className="z-10" />
      <div ref={glowRef} className="absolute w-64 h-64 rounded-full blur-3xl pointer-events-none z-0" style={{ background: 'var(--color-accent)', opacity: 0.05, transition: 'transform 0.4s ease, opacity 0.4s ease' }}></div>
    </div>
  );
}

function useCountUp(end, duration = 1500, startTrigger = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startTrigger) return;
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeProgress = progress * (2 - progress); // quadratic ease out
      setCount(Math.floor(easeProgress * end));
      
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [end, duration, startTrigger]);

  return count;
}

function TrustMetricsBar({ lang }) {
  const [triggered, setTriggered] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTriggered(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const success = useCountUp(99, 1500, triggered);
  const countries = useCountUp(130, 1600, triggered);
  const clientsServed = useCountUp(500, 1800, triggered);
  const professionals = useCountUp(15, 1200, triggered);

  const labels = {
    en: {
      years: 'Success Rate',
      cases: 'Countries Covered',
      clients: 'Clients Served',
      areas: 'Professionals'
    },
    ar: {
      years: 'نسبة النجاح',
      cases: 'الدول المشمولة',
      clients: 'العملاء المستفيدون',
      areas: 'المحترفون القانونيون'
    }
  };

  const L = labels[lang] || labels.en;

  return (
    <div ref={containerRef} className="trust-metrics-bar w-full py-8 text-[var(--text-primary)] relative z-10 border-y border-[var(--color-border)]">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl md:text-5xl font-heading font-bold text-brand-gold">{success}%</div>
            <div className="text-xs uppercase tracking-wider text-[var(--text-secondary)] mt-2">{L.years}</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-heading font-bold text-brand-gold">{countries}+</div>
            <div className="text-xs uppercase tracking-wider text-[var(--text-secondary)] mt-2">{L.cases}</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-heading font-bold text-brand-gold">{clientsServed}+</div>
            <div className="text-xs uppercase tracking-wider text-[var(--text-secondary)] mt-2">{L.clients}</div>
          </div>
          <div>
            <div className="text-4xl md:text-5xl font-heading font-bold text-brand-gold">{professionals}+</div>
            <div className="text-xs uppercase tracking-wider text-[var(--text-secondary)] mt-2">{L.areas}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScrollVelocityTicker({ lang }) {
  const containerRef = useRef(null);
  const scrollPosRef = useRef(0);
  useEffect(() => { scrollPosRef.current = window.scrollY; }, []);
  const velocityRef = useRef(0);
  const positionRef = useRef(0);
  const animRef = useRef(null);

  const phrases = [
    "Corporate Law",
    "M&A",
    "Arbitration",
    "Litigation",
    "Banking & Finance",
    "Regulatory Advisory"
  ];
  
  const phrasesAr = [
    "قانون الشركات",
    "الدمج والاستحواذ",
    "التحكيم",
    "التقاضي",
    "الخدمات المصرفية والتمويل",
    "الاستشارات التنظيمية"
  ];

  const list = {
    en: phrases,
    ar: phrasesAr,
    zh: ["公司法", "并购交易", "商事仲裁", "商业诉讼", "银行与金融", "监管合规咨询"]
  }[lang] || phrases;

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const diff = currentScroll - scrollPosRef.current;
      scrollPosRef.current = currentScroll;
      // Convert scroll difference to velocity with damping effect
      velocityRef.current += diff * 0.05;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    let lastTime = performance.now();
    const render = (time) => {
      const delta = time - lastTime;
      lastTime = time;

      velocityRef.current *= 0.95;

      // Restrained drift speed (slower for premium feel)
      const baseSpeed = lang === 'ar' ? 0.018 : -0.018; 
      const speed = baseSpeed + velocityRef.current * 0.003;
      
      positionRef.current += speed * delta;

      if (containerRef.current) {
        const trackWidth = containerRef.current.scrollWidth / 2;
        if (trackWidth > 0) {
          if (lang === 'ar') {
            // In Arabic RTL, shift is positive, wraps at 0 back to -trackWidth
            if (positionRef.current === 0) {
              positionRef.current = -trackWidth;
            }
            if (positionRef.current >= 0) {
              positionRef.current -= trackWidth;
            }
          } else {
            // In English LTR, shift is negative, wraps at -trackWidth back to 0
            if (positionRef.current <= -trackWidth) {
              positionRef.current += trackWidth;
            }
          }
        }
        containerRef.current.style.transform = `translate3d(${positionRef.current}px, 0, 0)`;
      }

      animRef.current = requestAnimationFrame(render);
    };

    animRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animRef.current);
    };
  }, [lang]);

  // Duplicate items 4 times to fill track width completely
  const repeatedList = [...list, ...list, ...list, ...list];

  return (
    <div className="scroll-velocity-wrapper overflow-hidden w-full py-3 border-y border-[var(--color-border)] bg-[var(--surface)]/20 backdrop-blur-sm relative my-8">
      <div 
        ref={containerRef} 
        className="scroll-velocity-track flex items-center whitespace-nowrap will-change-transform"
        style={{ width: 'max-content' }}
      >
        {/* Block 1 */}
        <div className="flex items-center gap-12 pe-12">
          {repeatedList.map((phrase, idx) => (
            <span 
              key={`b1-${idx}`} 
              className="text-xs font-body font-bold text-brand-gold/60 uppercase tracking-widest flex items-center gap-3"
            >
              <span>{phrase}</span>
              <span className="text-[8px] opacity-40">✦</span>
            </span>
          ))}
        </div>
        {/* Block 2 (identical copy) */}
        <div className="flex items-center gap-12 pe-12" aria-hidden="true">
          {repeatedList.map((phrase, idx) => (
            <span 
              key={`b2-${idx}`} 
              className="text-xs font-body font-bold text-brand-gold/60 uppercase tracking-widest flex items-center gap-3"
            >
              <span>{phrase}</span>
              <span className="text-[8px] opacity-40">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function HeroSection({ onNav, lang }) {
  const C = {
    en: {
      eyebrow: 'LAWGICAL GROUP • DUBAI, UAE',
      cta1: 'Get Expert Advice',
      cta2: 'Explore Practice Areas',
      scroll: 'Scroll',
    },
    ar: {
      eyebrow: 'مجموعة لوجيكال • دبي، الإمارات',
      cta1: 'احجز استشارة',
      cta2: 'استكشف مجالاتنا',
      scroll: 'تمرير',
    },
    zh: {
      eyebrow: 'LAWGICAL GROUP • 阿联酋迪拜',
      cta1: '获取专家建议',
      cta2: '探索专业领域',
      scroll: '滚动',
    }
  }[lang] || { en: {} };

  return (
    <section className="hero bg-[var(--background)] min-h-[100dvh] relative overflow-hidden w-full" aria-label="Hero">
      {/* Background Video */}
      <div className="hero-bg absolute inset-0 pointer-events-none" aria-hidden="true">
        <video
          className="hero-video-bg absolute inset-0 w-full h-full object-cover object-center"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          ref={(el) => { if (el) { el.defaultMuted = true; el.muted = true; } }}
          style={{ zIndex: 0 }}
        >
          <source src="/videos/hero/lawgical-hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-video-overlay absolute inset-0" style={{ zIndex: 1 }}></div>
      </div>

      {/* Content Container */}
      <div className="container relative z-10 h-full min-h-[100dvh] pt-[120px] pb-24 md:pt-[100px] md:pb-20 flex flex-col justify-between">
        {/* Top-left: Eyebrow + Divider Unit */}
        <div className="hero-brand-group flex flex-col items-start text-start" style={{ position: 'relative', zIndex: 10 }}>
          <span className="eyebrow text-brand-gold text-[10px] md:text-xs uppercase tracking-[0.25em] font-body font-semibold block mb-3">
            {C.eyebrow}
          </span>
          <div className="divider bg-brand-gold/30 w-12 h-[1px]"></div>
        </div>
        
      </div>

      {/* Scroll Hint */}
      <div className="hero-scroll-hint absolute bottom-8 start-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] tracking-widest uppercase text-[var(--text-secondary)] opacity-60 pointer-events-none" style={{ zIndex: 10 }} aria-hidden="true">
        <div className="hero-scroll-line w-[1px] h-10 bg-gradient-to-b from-brand-gold to-transparent animate-bounce"></div>
        <span>{C.scroll}</span>
      </div>
    </section>
  );
}

function HeroIntroductionSection({ onNav, lang }) {
  const C = {
    en: {
      eyebrow: 'About Lawgical Group',
      title1: 'Navigating Complexity.',
      title2: 'Delivering Excellence.',
      sub: 'Lawgical Group guides UAE businesses and investors through complex transactions and regulatory matters with expertise and precision.'
    },
    ar: {
      eyebrow: 'حول مجموعة لوجيكال',
      title1: 'توجيه مسارك الاستراتيجي.',
      title2: 'تقديم التميز القانوني.',
      sub: 'مجموعة لوجيكال تُرشد الشركات والمستثمرين في الإمارات عبر المعاملات المعقدة والشؤون التنظيمية بخبرة ودقة.'
    },
    zh: {
      eyebrow: '关于 Lawgical Group',
      title1: '引领您的战略航向。',
      title2: '交付卓越法律服务。',
      sub: 'Lawgical Group 凭借专业知识与精准执行，引导阿联酋企业和投资者应对复杂的交易与监管事务。'
    }
  }[lang] || { en: {} };

  return (
    <section className="section bg-[var(--background)] text-[var(--text-primary)] relative overflow-hidden" style={{ paddingBottom: 64 }} aria-labelledby="intro-heading">
      <div className="container relative z-10 w-full">
        <div style={{ maxWidth: 800 }} className="mx-auto text-center">
          <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-4">{C.eyebrow}</span>
          <div className="divider bg-brand-gold w-16 h-[2px] mb-8 mx-auto"></div>
          <h2 className="text-3xl md:text-5xl font-heading text-[var(--text-primary)] font-bold leading-tight mb-6" id="intro-heading">
            <span className="block mb-2">{C.title1}</span>
            <span className="block mb-2 text-brand-gold">{C.title2}</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">{C.sub}</p>
        </div>
      </div>
      <ScrollVelocityTicker lang={lang} />
    </section>
  );
}

function ImageRevealCard({ id, name, summary, imgUrl, onClick, lang }) {
  const number = id < 10 ? `0${id}` : id;
  return (
    <div 
      onClick={onClick}
      className="image-reveal-card h-72 p-8 flex flex-col justify-end group cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label={name}
      onKeyDown={e => e.key === 'Enter' && onClick()}
    >
      <img src={imgUrl} alt={name} className="image-reveal-bg" />
      <div className="card-content">
        <span className="text-brand-gold font-heading text-4xl font-extrabold opacity-40 block mb-2">{number}</span>
        <h3 className="text-xl font-heading font-bold text-[var(--text-primary)] mb-2 group-hover:text-brand-gold transition-colors">{name}</h3>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4 line-clamp-2">{summary}</p>
        <span className="inline-block text-xs font-body font-bold text-brand-gold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
          {lang === 'ar' ? 'عرض التفاصيل ←' : 'Learn More →'}
        </span>
      </div>
    </div>
  );
}

function HomeAbout({ onNav, lang }) {
  const C = {
    en: {
      eyebrow: 'About Lawgical Group',
      title: 'Trusted Legal Partners Since 2004',
      p1: 'Lawgical Group is a premier corporate law firm based in Dubai, providing strategic legal solutions to businesses operating across the UAE and GCC region. We bring together experienced lawyers with deep local knowledge and international expertise.',
      p2: 'Our client-centric approach means we invest time understanding your business objectives before crafting legal strategies tailored to your specific needs and commercial realities.',
      cta1: 'Our Story',
      cta2: 'Meet the Team',
      quote: '"Providing tailored solutions that protect our clients\' interests and enable their growth across the region."',
      board: 'Board of Directors'
    },
    ar: {
      eyebrow: 'حول مجموعة لوجيكال',
      title: 'شركاء قانونيون موثوقون منذ عام 2004',
      p1: 'مجموعة لوجيكال هي شركة محاماة رائدة للشركات مقرها دبي، تقدم حلولاً قانونية استراتيجية للشركات العاملة في الإمارات ومنطقة الخليج. نحن نجمع بين المحامين ذوي الخبرة والمعرفة المحلية العميقة والكفاءة الدولية.',
      p2: 'نهجنا المتمحور حول العميل يعني أننا نستثمر الوقت في فهم أهداف عملك قبل وضع استراتيجيات قانونية مصممة خصيصًا لتلبية احتياجاتك الخاصة والواقع التجاري.',
      cta1: 'قصتنا',
      cta2: 'فريقنا',
      quote: '"تقديم حلول مصممة تحمي مصالح عملائنا وتمكنهم من النمو في جميع أنحاء المنطقة."',
      board: 'مجلس الإدارة'
    },
    zh: {
      eyebrow: '关于 Lawgical Group',
      title: '自 2004 年起值得信赖的法律伙伴',
      p1: 'Lawgical Group 是总部位于迪拜的一流公司法律事务所，为阿联酋及海合会 (GCC) 地区运营的企业提供战略法律解决方案。我们凝聚了兼具深厚本土认知与国际专业视角的资深律师团队。',
      p2: '我们以客户为中心，在制定切合您具体需求与商业实际的法律策略之前，致力于深入理解您的业务目标。',
      cta1: '我们的故事',
      cta2: '引荐团队',
      quote: '“提供定制化解决方案，保护客户利益并助力其在区域内蓬勃发展。”',
      board: '董事会'
    }
  }[lang] || { en: {} };

  return (
    <section className="section bg-[var(--background)] text-[var(--text-primary)]" aria-labelledby="about-preview-heading">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{C.eyebrow}</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--text-primary)] mb-6" id="about-preview-heading">{C.title}</h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mb-8"></div>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-6">{C.p1}</p>
            <p className="text-[var(--text-secondary)] leading-relaxed mb-8">{C.p2}</p>
            <div className="flex gap-4">
              <button className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={() => onNav('about')}>{C.cta1}</button>
              <button className="btn btn-outline-white border border-[var(--color-border)] hover:bg-[var(--color-accent-muted)] text-[var(--text-primary)] px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={() => onNav('attorneys')}>{C.cta2}</button>
            </div>
          </div>
          <div className="relative">
            {/* Spotlight overlay effect for visual luxury */}
            <div className="border border-brand-gold/20 bg-gradient-to-br from-brand-charcoal to-brand-navy p-10 rounded-lg relative overflow-hidden">
              <div className="absolute -top-12 -end-12 w-48 h-48 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none"></div>
              <blockquote className="font-heading italic text-xl md:text-2xl text-[var(--text-primary)] leading-relaxed mb-8">
                {C.quote}
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center font-bold text-brand-gold">L</div>
                <div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">Lawgical Group</div>
                  <div className="text-xs text-[var(--text-secondary)]">{C.board}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeTestimonials({ lang }) {
  return (
    <section className="section bg-[var(--background)] text-[var(--text-primary)]" aria-labelledby="testimonials-heading">
      <div className="container">
        {(() => {
          const T = {
            en: { eyebrow: 'Client Feedback', title: 'Client Testimonials' },
            ar: { eyebrow: 'آراء عملائنا', title: 'شهادات التقدير والولاء' },
            zh: { eyebrow: '客户反馈', title: '客户证言' }
          }[lang] || { en: {} };
          return (
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--text-primary)]" id="testimonials-heading">{T.title}</h2>
              <div className="divider bg-brand-gold w-12 h-[2px] mx-auto my-6"></div>
            </div>
          );
        })()}
        <PremiumTestimonialCarousel lang={lang} />
      </div>
    </section>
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

function HomeInsights({ insights, onNav, lang }) {
  const T = {
    en: { eyebrow: 'Latest Insights', title: 'From Our Lawyers', btn: 'All Insights →', read: 'Read Article →' },
    ar: { eyebrow: 'آخر المستجدات', title: 'مقالات وتحليلات قانونية', btn: 'جميع المقالات ←', read: 'اقرأ المزيد ←' },
    zh: { eyebrow: '最新资讯', title: '律师视点', btn: '全部资讯 →', read: '阅读全文 →' }
  }[lang] || { en: {} };

  const featured = insights[0];
  const list = insights.slice(1, 4);

  const getCat = (ins) => lang === 'zh' ? (ins.categoryZh || ins.category) : ins.category;
  const getTitle = (ins) => lang === 'zh' ? (ins.titleZh || ins.title) : ins.title;
  const getSnippet = (ins) => lang === 'zh' ? (ins.snippetZh || ins.snippet) : ins.snippet;
  const getDate = (ins) => lang === 'zh' ? (ins.dateZh || ins.date) : ins.date;

  return (
    <section className="section bg-[var(--surface)] text-[var(--text-primary)]" aria-labelledby="insights-preview-heading">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--text-primary)]" id="insights-preview-heading" style={{ marginBottom: 0 }}>{T.title}</h2>
          </div>
          <button className="btn btn-outline-white border border-[var(--color-border)] hover:bg-[var(--color-accent-muted)] text-[var(--text-primary)] px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={() => onNav('insights')}>
            {T.btn}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Featured Article */}
          {featured && (
            <div className="group cursor-pointer flex flex-col h-full" onClick={() => onNav('insights')}>
              <div className="relative overflow-hidden rounded-lg mb-6 h-80 lg:h-[420px] w-full">
                <img src={INSIGHT_IMAGES[featured.category] || INSIGHT_IMAGES['Corporate Law']} alt="" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-card)] via-transparent to-transparent opacity-80 z-0"></div>
                <span className="bg-brand-gold/90 text-brand-navy text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded absolute bottom-6 start-6 z-10 shadow-lg">{getCat(featured)}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-[var(--text-primary)] mb-4 group-hover:text-brand-gold transition-colors">{getTitle(featured)}</h3>
              <p className="text-[var(--text-secondary)] text-base leading-relaxed mb-6 line-clamp-3 flex-grow">{getSnippet(featured)}</p>
              <div className="flex items-center text-xs text-[var(--text-secondary)] gap-4 font-medium uppercase tracking-wider">
                <span>{getDate(featured)}</span>
                <span className="w-1 h-1 rounded-full bg-brand-gold/50"></span>
                <span>5 MIN READ</span>
              </div>
            </div>
          )}

          {/* Right: Stacked Cards */}
          <div className="flex flex-col gap-6 justify-start">
            {list.map(ins => (
              <div key={ins.id} className="group cursor-pointer flex items-center gap-6 p-4 rounded-lg hover:bg-[var(--background)] border border-transparent hover:border-[var(--color-border)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg" onClick={() => onNav('insights')}>
                <div className="w-32 h-24 flex-shrink-0 overflow-hidden rounded relative">
                  <img src={INSIGHT_IMAGES[ins.category] || INSIGHT_IMAGES['Corporate Law']} alt="" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-out" />
                </div>
                <div className="flex-grow flex flex-col justify-center">
                  <span className="text-brand-gold text-[10px] uppercase font-bold tracking-wider mb-2 block">{getCat(ins)}</span>
                  <h4 className="text-base font-heading font-bold text-[var(--text-primary)] mb-3 group-hover:text-brand-gold transition-colors line-clamp-2">{getTitle(ins)}</h4>
                  <div className="flex items-center justify-between text-xs text-[var(--text-secondary)] font-medium uppercase tracking-wider">
                    <div className="flex items-center gap-3">
                      <span>{getDate(ins)}</span>
                      <span className="w-1 h-1 rounded-full bg-brand-gold/50"></span>
                      <span>5 MIN READ</span>
                    </div>
                    <span className="text-brand-gold opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeCTA({ onNav, lang }) {
  const C = {
    en: {
      eyebrow: 'Get Started',
      title: 'Ready to Discuss Your Legal Needs?',
      sub: 'Our team is ready to provide the expert legal counsel your business deserves. Let\'s start with a conversation.',
      btn1: 'Book a Consultation',
      btn2: 'Meet Our Team'
    },
    ar: {
      eyebrow: 'ابدأ اليوم',
      title: 'هل أنت جاهز لمناقشة احتياجاتك القانونية؟',
      sub: 'فريقنا مستعد لتقديم الاستشارات القانونية المتخصصة التي تستحقها أعمالك. دعنا نبدأ بمحادثة.',
      btn1: 'احجز استشارة',
      btn2: 'قابل فريقنا'
    },
    zh: {
      eyebrow: '即刻开始',
      title: '准备好讨论您的法律需求了吗？',
      sub: '我们的团队已准备好提供您企业应得的专家级法律服务。让我们从一次对话开始。',
      btn1: '预约咨询',
      btn2: '引荐团队'
    }
  }[lang] || { en: {} };

  return (
    <section className="section bg-[var(--background)] text-[var(--text-primary)] relative overflow-hidden" aria-labelledby="cta-heading">
      <div className="hero-bg-grid absolute inset-0 opacity-20 pointer-events-none"></div>
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-4">{C.eyebrow}</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-[var(--text-primary)] mb-6" id="cta-heading">{C.title}</h2>
          <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-10 max-w-2xl">{C.sub}</p>
          <div className="flex flex-wrap justify-center gap-6">
            <button className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy px-8 py-3.5 font-semibold uppercase text-xs tracking-wider" onClick={() => onNav('contact')}>{C.btn1}</button>
            <button className="btn btn-outline-white border border-[var(--color-border)] hover:bg-[var(--color-accent-muted)] text-[var(--text-primary)] px-8 py-3.5 font-semibold uppercase text-xs tracking-wider" onClick={() => onNav('attorneys')}>{C.btn2}</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage({ practiceAreas, insights, onNav, lang }) {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); e.target.setAttribute('data-visible', 'true'); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <main style={{ animation: 'fadeIn 0.5s ease-out' }}>
      <HeroSection onNav={onNav} lang={lang} />
      <HeroIntroductionSection onNav={onNav} lang={lang} />
      <TrustMetricsBar lang={lang} />
      
      <HomeAbout onNav={onNav} lang={lang} />
      
      <PremiumIndustries lang={lang} />
      <ClientStories lang={lang} />
      <CorporatePartnerEcosystem lang={lang} />
      
      <CSRShowcase lang={lang} onNav={onNav} />
      <HomeInsights insights={insights} onNav={onNav} lang={lang} />
      <HomeCTA onNav={onNav} lang={lang} />
    </main>
  );
}
