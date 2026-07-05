import { PRACTICE_PREVIEWS } from '@/lib/data';
import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
// About (with timeline & leadership spotlight) + Practice Areas (with image reveal cards)
// Exports: AboutPage, PracticePage

const MILESTONES = [
  { 
    year: '2004', 
    title: 'Founded in Dubai', 
    titleZh: '创立于迪拜',
    desc: 'Lawgical Group established as a boutique corporate advisory practice in the heart of Dubai.',
    descZh: 'Lawgical Group 成立于迪拜市中心，最初是一家精品公司顾问事务所。'
  },
  { 
    year: '2008', 
    title: 'Regional Expansion', 
    titleZh: '区域拓展',
    desc: 'Extended our services to serve clients across the GCC, building a cross-border transactions practice.',
    descZh: '业务延伸至服务整个海合会地区的客户，建立起跨境交易服务业务。'
  },
  { 
    year: '2012', 
    title: 'Litigation Practice Launched', 
    titleZh: '推出诉讼业务',
    desc: 'Expanded into commercial litigation and international arbitration, representing clients in DIAC and ICC proceedings.',
    descZh: '业务扩展至商业诉讼与国际仲裁，代表客户参与 DIAC 和 ICC 仲裁程序。'
  },
  { 
    year: '2016', 
    title: 'DIFC & ADGM Expertise', 
    titleZh: 'DIFC 与 ADGM 专业知识',
    desc: 'Developed specialist capabilities advising clients in the DIFC and Abu Dhabi Global Market jurisdictions.',
    descZh: '建立起在迪拜国际金融中心（DIFC）和阿布扎比全球市场（ADGM）司法管辖区为客户提供服务的高水平专业能力。'
  },
  { 
    year: '2020', 
    title: 'Digital & Regulatory Advisory', 
    titleZh: '数字与监管咨询',
    desc: 'Launched a dedicated regulatory and compliance practice to serve the UAE\'s fast-evolving technology and fintech sector.',
    descZh: '推出专门的监管与合规业务，服务于阿联酋快速发展的科技与金融科技行业。'
  },
  { 
    year: '2024', 
    title: 'Two Decades of Excellence', 
    titleZh: '卓越二十载',
    desc: 'Celebrating 20 years of trusted legal counsel, with 200+ corporate clients across the UAE and GCC.',
    descZh: '庆祝提供信赖法律服务 20 周年，在阿联酋和海合会地区拥有 200 多家企业客户。'
  },
];

const PRACTICE_IMAGES = {
  1: '/images/insights/corporate_law.png',
  2: '/images/insights/transactions.png',
  3: '/images/insights/corporate_law.png',
  4: '/images/insights/corporate_law.png',
  5: '/images/insights/employment.png',
  6: '/images/insights/arbitration.png',
  7: '/images/insights/arbitration.png',
  8: '/images/insights/real_estate.png',
  9: '/images/insights/regulatory.png',
  10: '/images/insights/transactions.png',
  11: '/images/insights/regulatory.png',
  12: '/images/insights/corporate_law.png',
  13: '/images/insights/transactions.png',
  14: '/images/insights/corporate_law.png',
  15: '/images/insights/arbitration.png',
  16: '/images/insights/corporate_law.png',
};

const JOURNEY_PILLARS = [
  {
    step: '01',
    nameEn: 'TRUST',
    nameAr: 'الثقة',
    nameZh: '信任',
    subEn: 'The Foundation of Counsel',
    subAr: 'أساس الاستشارة',
    subZh: '顾问的基石',
    descEn: 'For over twenty years, we have built relationships on absolute confidentiality, clear alignment, and deep trust. Every legal strategy begins with a shared commitment.',
    descAr: 'على مدى أكثر من عشرين عاماً، بنينا علاقاتنا على السرية المطلقة والنزاهة والعمل الدؤوب. فكل استراتيجية قانونية تبدأ بالتزام مشترك وثقة متبادلة.',
    descZh: '二十多年来，我们始终在绝对保密、高度协同与深厚信任的基础上建立合作关系。每一项法律策略都始于共同的承诺。'
  },
  {
    step: '02',
    nameEn: 'EXPERTISE',
    nameAr: 'الخبرة',
    nameZh: '专业',
    subEn: 'Mastery of the Legal Landscape',
    subAr: 'التمكن من المشهد القانوني',
    subZh: '精通法律版图',
    descEn: 'Across 16 practice areas and two jurisdictions, our advocates bring court-certified authority and deep regulatory insight to protect your commercial interests.',
    descAr: 'في 16 مجال ممارسة وضمن نطاقين قضائيين، يقدم محامونا مستويات استثنائية من الخبرة والعمق القانوني لحماية مصالحك التجارية.',
    descZh: '在 16 个业务领域和两个司法管辖区内，我们的律师凭借法院认证的权威和深厚的监管洞察力保护您的商业利益。'
  },
  {
    step: '03',
    nameEn: 'STRATEGY',
    nameAr: 'الاستراتيجية',
    nameZh: '战略',
    subEn: 'Precision in Execution',
    subAr: 'الدقة في التنفيذ',
    subZh: '精准执行',
    descEn: 'Law is not a static set of rules, but a framework for growth. We translate complex regional regulations into precise, actionable strategies tailored to your business objectives.',
    descAr: 'القانون ليس مجرد قواعد جامدة، بل هو إطار للنمو والتمكين. نحن نترجم الأنظمة الإقليمية المعقدة إلى استراتيجيات دقيقة وقابلة للتنفيذ تناسب أهداف أعمالك.',
    descZh: '法律不是一成不变的规则，而是增长的框架。我们将复杂的区域法规转化为量身定制、精准且可执行的战略，以实现您的商业目标。'
  },
  {
    step: '04',
    nameEn: 'RESULTS',
    nameAr: 'التمكين القانوني',
    nameZh: '成果',
    subEn: 'Proven Corporate Outcomes',
    subAr: 'نتائج مؤسسية مثبتة',
    subZh: '经证实的商业成效',
    descEn: 'From high-stakes dispute resolution to multi-million dollar cross-border acquisitions, we deliver measurable results that secure your business and empower your future.',
    descAr: 'بدءاً من تسوية النزاعات الكبرى إلى عمليات الاستحواذ العابرة للحدود بمليارات الدولارات، نحن نحقق نتائج ملموسة تؤمن أعمالك وتمهد الطريق لنموك المستقبلي.',
    descZh: '从高风险的争议解决到数百万美元的跨境并购，我们提供可衡量的成果，为您的业务保驾护航并赋能您的未来。'
  }
];

// --- SKYLINE IMAGE PATHS: Swap these to update the hero background without changing code ---
const SKYLINE_IMAGES = {
  // Primary skyline — the hero layer (use user's reference images for best quality)
  primary: 'Refrence/Award-winning_architectural_visualization_of_the_202606132120.jpeg',
  // Secondary skyline for mid-depth parallax layer
  secondary: 'Refrence/Panoramic_view_of_the_Dubai_202606132121.jpeg',
  // Atmospheric glow overlay
  glow: 'references/dubai-skyline/skyline-glow.png',
};

function ThreeArchitectureBg({ active = true }) {
  const mountRef = useRef(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;
    if (isMobile) return;

    const container = mountRef.current;
    if (!container) return;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // --- SCENE SETUP ---
    const scene = new THREE.Scene();

    // Orthographic camera for image-plane layering (no perspective distortion on the images)
    const aspect = width / height;
    const frustumHeight = 2;
    const frustumWidth = frustumHeight * aspect;
    const camera = new THREE.OrthographicCamera(
      -frustumWidth / 2, frustumWidth / 2,
      frustumHeight / 2, -frustumHeight / 2,
      0.1, 100
    );
    camera.position.set(0, 0, 10);
    camera.lookAt(0, 0, 0);

    // Renderer — transparent background so the CSS navy shows through
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Main group for all layers
    const layerGroup = new THREE.Group();
    scene.add(layerGroup);

    // --- TEXTURE LOADER ---
    const textureLoader = new THREE.TextureLoader();
    const loadedTextures = [];

    // Helper: create a textured plane that fills the viewport
    const createImagePlane = (texturePath, z, opacity, scaleMultiplier, yOffset) => {
      return new Promise((resolve) => {
        textureLoader.load(texturePath, (texture) => {
          texture.minFilter = THREE.LinearFilter;
          texture.magFilter = THREE.LinearFilter;
          texture.colorSpace = THREE.SRGBColorSpace;
          loadedTextures.push(texture);

          const imgAspect = texture.image.width / texture.image.height;
          
          // Scale the plane to cover the viewport completely (object-fit: cover)
          let planeW, planeH;
          if (imgAspect > aspect) {
            // Image is wider — scale height to match, width overflows
            planeH = frustumHeight * scaleMultiplier;
            planeW = planeH * imgAspect;
          } else {
            // Image is taller — scale width to match, height overflows
            planeW = frustumWidth * scaleMultiplier;
            planeH = planeW / imgAspect;
          }

          const geometry = new THREE.PlaneGeometry(planeW, planeH);
          const material = new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            opacity: opacity,
            depthTest: false,
            depthWrite: false,
          });

          const mesh = new THREE.Mesh(geometry, material);
          mesh.position.set(0, yOffset || 0, z);
          mesh.userData.baseY = yOffset || 0;
          mesh.userData.parallaxFactor = z; // deeper layers move less
          layerGroup.add(mesh);
          resolve(mesh);
        }, undefined, () => {
          // Texture load failed — resolve silently
          resolve(null);
        });
      });
    };

    // Helper: create a reflected (flipped) plane for water reflection effect
    const createReflectionPlane = (texturePath, z, opacity, yOffset) => {
      return new Promise((resolve) => {
        textureLoader.load(texturePath, (texture) => {
          texture.minFilter = THREE.LinearFilter;
          texture.magFilter = THREE.LinearFilter;
          texture.colorSpace = THREE.SRGBColorSpace;
          loadedTextures.push(texture);

          const imgAspect = texture.image.width / texture.image.height;
          let planeW, planeH;
          if (imgAspect > aspect) {
            planeH = frustumHeight * 0.55;
            planeW = planeH * imgAspect;
          } else {
            planeW = frustumWidth * 1.15;
            planeH = planeW / imgAspect;
          }

          const geometry = new THREE.PlaneGeometry(planeW, planeH);
          const material = new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            opacity: opacity,
            depthTest: false,
            depthWrite: false,
          });

          const mesh = new THREE.Mesh(geometry, material);
          // Flip vertically for reflection
          mesh.scale.y = -1;
          mesh.position.set(0, yOffset, z);
          mesh.userData.baseY = yOffset;
          mesh.userData.isReflection = true;
          layerGroup.add(mesh);
          resolve(mesh);
        }, undefined, () => resolve(null));
      });
    };

    // --- FLOATING GOLD PARTICLES ---
    const particleCount = 60;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSpeeds = [];

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * frustumWidth * 1.5;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * frustumHeight * 1.5;
      particlePositions[i * 3 + 2] = 3 + Math.random() * 2;
      particleSpeeds.push({
        vx: (Math.random() - 0.5) * 0.0002,
        vy: (Math.random() - 0.5) * 0.00015 + 0.00005,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xD4AF37,
      size: 0.008,
      transparent: true,
      opacity: 0.25,
      sizeAttenuation: true,
      depthTest: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    layerGroup.add(particles);

    // --- LOAD ALL LAYERS ---
    let skylinePlanes = [];

    const initLayers = async () => {
      const results = await Promise.all([
        // Layer 0 — Background skyline (deepest, slight scale up for parallax room)
        createImagePlane(SKYLINE_IMAGES.secondary, -2, 0.3, 1.2, 0.05),
        // Layer 1 — Primary skyline (main visual, full opacity)
        createImagePlane(SKYLINE_IMAGES.primary, 0, 0.85, 1.15, 0),
        // Layer 2 — Atmospheric glow overlay
        createImagePlane(SKYLINE_IMAGES.glow, 2, 0.15, 1.3, -0.15),
        // Layer 3 — Water reflection (positioned below)
        createReflectionPlane(SKYLINE_IMAGES.primary, -1, 0.12, -0.85),
      ]);
      skylinePlanes = results.filter(Boolean);
    };

    initLayers();

    // --- ANIMATION LOOP ---
    let animationFrameId;
    let time = 0;

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      const newAspect = w / h;
      const newFW = frustumHeight * newAspect;

      camera.left = -newFW / 2;
      camera.right = newFW / 2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (activeRef.current) {
        time += 1;

        // Ultra-subtle camera drift (barely perceptible)
        const driftX = Math.sin(time * 0.00004) * 0.012;
        const driftY = Math.cos(time * 0.00006) * 0.006;
        camera.position.x = driftX;
        camera.position.y = driftY;

        // Subtle parallax on each layer based on depth
        skylinePlanes.forEach((plane) => {
          if (!plane) return;
          const factor = plane.userData.parallaxFactor || 0;
          const baseY = plane.userData.baseY || 0;
          // Deeper layers drift less, foreground drifts more
          plane.position.x = driftX * (1 + factor * 0.15);
          plane.position.y = baseY + driftY * (1 + factor * 0.1);

          // Subtle opacity breathing for reflection layer
          if (plane.userData.isReflection) {
            plane.material.opacity = 0.10 + Math.sin(time * 0.0003) * 0.03;
          }
        });

        // Animate floating particles
        const positions = particleGeometry.attributes.position.array;
        for (let i = 0; i < particleCount; i++) {
          const s = particleSpeeds[i];
          positions[i * 3] += s.vx;
          positions[i * 3 + 1] += s.vy;

          // Wrap particles that leave view
          if (positions[i * 3 + 1] > frustumHeight) {
            positions[i * 3 + 1] = -frustumHeight;
            positions[i * 3] = (Math.random() - 0.5) * frustumWidth * 1.5;
          }
          if (Math.abs(positions[i * 3]) > frustumWidth) {
            positions[i * 3] = -positions[i * 3] * 0.9;
          }
        }
        particleGeometry.attributes.position.needsUpdate = true;

        // Subtle particle opacity pulse
        particleMaterial.opacity = 0.2 + Math.sin(time * 0.0005) * 0.08;

        renderer.render(scene, camera);
      }
    };

    animate();

    // --- CLEANUP ---
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      // Dispose textures
      loadedTextures.forEach(t => t.dispose());

      // Dispose geometries and materials
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach(m => {
              if (m.map) m.map.dispose();
              m.dispose();
            });
          } else {
            if (object.material.map) object.material.map.dispose();
            object.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (container && renderer.domElement.parentNode) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Mobile: static CSS background fallback
  const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;
  if (isMobile) {
    return (
      <div 
        className="journey-three-bg-canvas"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          backgroundImage: `url('${SKYLINE_IMAGES.primary}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%',
          backgroundRepeat: 'no-repeat',
          opacity: 0.5,
          filter: 'brightness(0.7)',
        }}
      />
    );
  }

  return (
    <div 
      ref={mountRef} 
      className="journey-three-bg-canvas" 
      style={{ 
        position: 'absolute', 
        inset: 0, 
        zIndex: 0, 
        pointerEvents: 'none',
        opacity: 1
      }} 
    />
  );
}


function AboutScrollJourney({ lang }) {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0); // 0: Intro, 1-4: Pillars

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const containerHeight = rect.height;
      const viewportHeight = window.innerHeight;
      
      const scrolled = -rect.top;
      const maxScroll = containerHeight - viewportHeight;
      
      if (maxScroll <= 0) return;
      
      let progress = scrolled / maxScroll;
      progress = Math.max(0, Math.min(1, progress));
      setScrollProgress(progress);
      
      if (progress < 0.12) {
        setActiveStep(0);
      } else if (progress < 0.35) {
        setActiveStep(1);
      } else if (progress < 0.58) {
        setActiveStep(2);
      } else if (progress < 0.81) {
        setActiveStep(3);
      } else {
        setActiveStep(4);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  let linePercentage = 0;
  if (scrollProgress >= 0.12) {
    linePercentage = (scrollProgress - 0.12) / (0.85 - 0.12);
    linePercentage = Math.max(0, Math.min(1, linePercentage)) * 100;
  }

  const isAr = lang === 'ar';
  const isZh = lang === 'zh';

  return (
    <div className="journey-scroll-container" ref={containerRef}>
      
      <div className="journey-sticky-content">
        {/* Intro Screen */}
        <div className={`journey-intro-pane ${activeStep === 0 ? 'active' : ''}`}>
          <ThreeArchitectureBg active={activeStep === 0} />
          
          <div className="relative z-10">
            <h1 className="journey-intro-title">
              {isZh ? 'Lawgical Group 罗杰顾问' : (isAr ? 'مجموعة لوجيكال' : 'LAWGICAL GROUP')}
            </h1>
            <p className="journey-intro-subtitle">
              {isZh ? '二十年卓越法律服务' : (isAr ? '20 عاماً من التميز القانوني' : '20 YEARS OF LEGAL EXCELLENCE')}
            </p>
            <div className="journey-scroll-hint">
              <span className="journey-scroll-text">
                {isZh ? '向下滚动 探索更多' : (isAr ? 'مرّر للاكتشاف' : 'Scroll To Discover')}
              </span>
              <div className="journey-scroll-line"></div>
            </div>
          </div>
        </div>

        {/* Pillars Grid */}
        <div className={`journey-grid ${activeStep > 0 ? 'active' : ''}`}>
          {/* Timeline Column */}
          <div className="journey-path-col">
            <div className="journey-line-container">
              <div 
                className="journey-line-fill" 
                style={{ '--line-fill': `${linePercentage}%` }}
              ></div>
            </div>
            <div className="journey-nodes-list">
              {JOURNEY_PILLARS.map((p, idx) => {
                const stepNum = idx + 1;
                const isActive = activeStep === stepNum;
                const isCompleted = activeStep > stepNum;
                return (
                  <div key={p.step} className="journey-node-item">
                    <div className={`journey-node-circle ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}>
                      {isCompleted ? '✓' : p.step}
                    </div>
                    <span className="journey-node-label">
                      {isZh ? p.nameZh : (isAr ? p.nameAr : p.nameEn)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Details Column */}
          <div className="journey-content-col">
            {JOURNEY_PILLARS.map((p, idx) => {
              const stepNum = idx + 1;
              const isActive = activeStep === stepNum;
              return (
                <div key={p.step} className={`journey-detail-panel ${isActive ? 'active' : ''}`}>
                  <div className="journey-watermark">{p.step}</div>
                  <span className="journey-pillar-subtitle">
                    {isZh ? p.subZh : (isAr ? p.subAr : p.subEn)}
                  </span>
                  <h2 className="journey-pillar-title">
                    {isZh ? p.nameZh : (isAr ? p.nameAr : p.nameEn)}
                  </h2>
                  <p className="journey-pillar-desc">
                    {isZh ? p.descZh : (isAr ? p.descAr : p.descEn)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutPage({ attorneys, onNav, lang }) {
  const values = {
    en: [
      { title: 'Integrity', desc: 'We uphold the highest ethical standards in every client relationship and legal matter we undertake.' },
      { title: 'Excellence', desc: 'We pursue the best possible outcome for our clients, refusing to compromise on quality or thoroughness.' },
      { title: 'Client First', desc: 'Your commercial objectives guide everything we do. We invest time to understand your business before offering advice.' },
    ],
    ar: [
      { title: 'النزاهة', desc: 'نحن نلتزم بأعلى المعايير الأخلاقية في كل علاقة مع العميل وكل قضية قانونية نتولاها.' },
      { title: 'التميز', desc: 'نحن نسعى لتحقيق أفضل نتيجة ممكنة لعملائنا، ونرفض المساومة على الجودة أو الدقة.' },
      { title: 'العميل أولاً', desc: 'أهدافك التجارية توجه كل ما نقوم به. نحن نستثمر الوقت لفهم عملك قبل تقديم المشورة.' },
    ],
    zh: [
      { title: '诚信正直', desc: '我们在每一次客户合作和承办的法律事务中，都恪守最高标准的职业操守与伦理准则。' },
      { title: '追求卓越', desc: '我们为客户争取最理想的判决结果，在专业水准与调研深度上绝不妥协。' },
      { title: '客户至上', desc: '您的商业目标指引着我们的一切行动。在提供法律建议前，我们会深研您的业务情况。' },
    ]
  }[lang] || values.en;
  
  const awards = {
    en: [
      'Legal 500 — Recognised Firm, UAE 2025',
      'Chambers & Partners — Band 2, Corporate/M&A 2025',
      'IFLR1000 — Rising Firm of the Year 2024',
      'UAE Legal Awards — Best Boutique Firm 2023',
    ],
    ar: [
      'Legal 500 — مكتب معترف به، الإمارات 2025',
      'Chambers & Partners — الفئة الثانية، الشركات والدمج والاستحواذ 2025',
      'IFLR1000 — أفضل شركة صاعدة لعام 2024',
      'UAE Legal Awards — أفضل مكتب بوتيك 2023',
    ],
    zh: [
      'Legal 500 — 阿联酋推荐律师事务所 2025',
      'Chambers & Partners — 公司与并购领域第二等梯队 2025',
      'IFLR1000 — 年度新锐律师事务所 2024',
      '阿联酋法律大奖 — 最佳精品事务所 2023',
    ]
  }[lang] || awards.en;

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible'); entry.target.setAttribute('data-visible', 'true');
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <main className="bg-[var(--background)] text-[var(--text-primary)]">
      {/* Scroll Journey Intro */}
      <AboutScrollJourney lang={lang} />

      {/* Dark Header */}
      {(() => {
        const T = {
          en: { title: 'About Lawgical Group', desc: 'A premier corporate law firm built on two decades of experience serving businesses across the UAE and GCC.' },
          ar: { title: 'حول مجموعة لوجيكال', desc: 'شركة محاماة رائدة للشركات مبنية على عقدين من الخبرة في خدمة الشركات في جميع أنحاء الإمارات والخليج.' },
          zh: { title: '关于 Lawgical Group', desc: '一家依托二十载行业积淀、竭诚服务阿联酋与海合会地区企业的一流公司法律事务所。' }
        }[lang] || { en: {} };
        return (
          <section className="section bg-[var(--surface)] pt-32 pb-24 border-b border-[var(--color-border)] fade-in" id="about-story-start">
            <div className="container">
              <div style={{ maxWidth: 640 }}>
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--text-primary)] mb-6">{T.title}</h1>
                <div className="divider bg-brand-gold w-12 h-[2px] mb-8"></div>
                <p className="text-[var(--text-secondary)] text-lg leading-relaxed">{T.desc}</p>
              </div>
            </div>
          </section>
        );
      })()}

      {/* Mission + Vision */}
      {(() => {
        const T = {
          en: {
            mEyebrow: 'Our Mission', mTitle: 'Empowering Business Through Law', mP1: 'Our mission is to provide businesses with clear, commercially focused legal advice that enables confident decision-making. We translate complex legal landscapes into actionable strategies.', mP2: 'Founded in Dubai in 2004, Lawgical Group has grown from a boutique advisory practice into one of the UAE\'s most trusted law firms for corporate and commercial matters.',
            vEyebrow: 'Our Vision', vTitle: "The Region's Most Trusted Legal Partner", vP1: 'We aspire to be the first call for any business operating in the UAE and GCC — known not just for legal expertise, but for our ability to understand business and deliver results.', vP2: 'We are growing our team and capabilities to serve clients in new jurisdictions, bringing the same standard of excellence to every market we enter.'
          },
          ar: {
            mEyebrow: 'رسالتنا', mTitle: 'تمكين الأعمال من خلال القانون', mP1: 'رسالتنا هي تزويد الشركات بمشورة قانونية واضحة ومركزة تجاريًا تمكنها من اتخاذ القرارات بثقة. نحن نترجم المشاهد القانونية المعقدة إلى استراتيجيات قابلة للتنفيذ.', mP2: 'تأسست مجموعة لوجيكال في دبي عام 2004، ونمت من ممارسة استشارية بوتيك لتصبح واحدة من أكثر شركات المحاماة موثوقية في الإمارات للمسائل التجارية.',
            vEyebrow: 'رؤيتنا', vTitle: 'الشريك القانوني الأكثر موثوقية في المنطقة', vP1: 'نحن نطمح إلى أن نكون الخيار الأول لأي شركة تعمل في الإمارات ومنطقة الخليج — ليس فقط لمعرفتنا القانونية ولكن لقدرتنا على فهم الأعمال وتحقيق النتائج.', vP2: 'نحن نعمل على توسيع فريقنا وقدراتنا لخدمة العملاء في نطاقات قضائية جديدة، جالبين نفس معايير التميز إلى كل سوق ندخله.'
          },
          zh: {
            mEyebrow: '我们的使命', mTitle: '以法律赋能商业发展', mP1: '我们的使命是为企业提供清晰、以商业实效为导向的法律建议，助力企业做出从容自信的商业决策。我们将繁复的法律条文转化为切实可行的战略方案。', mP2: 'Lawgical Group 于 2004 年创立于迪拜，现已从一家精品顾问机构成长为阿联酋在公司与商业领域最受信赖的法律事务所之一。',
            vEyebrow: '我们的愿景', vTitle: '成为地区最值得信赖的合作伙伴', vP1: '我们的愿景是成为在阿联酋与海合会地区运营的各类型企业的第一选择 —— 我们不仅在法律专业上声誉卓著，更因深谙商业逻辑并能创造实效而闻名。', vP2: '我们正在持续扩大团队与服务版图，以期在新的司法管辖区服务广大客户，将始终如一的精湛水准带入我们涉足的每一个市场。'
          }
        }[lang] || {};
        return (
          <section className="section bg-[var(--background)] fade-in">
            <div className="container">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                  <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.mEyebrow}</span>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">{T.mTitle}</h2>
                  <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
                  <p className="text-[var(--text-secondary)] leading-relaxed mb-4">{T.mP1}</p>
                  <p className="text-[var(--text-secondary)] leading-relaxed">{T.mP2}</p>
                </div>
                <div>
                  <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.vEyebrow}</span>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4">{T.vTitle}</h2>
                  <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
                  <p className="text-[var(--text-secondary)] leading-relaxed mb-4">{T.vP1}</p>
                  <p className="text-[var(--text-secondary)] leading-relaxed">{T.vP2}</p>
                </div>
              </div>
            </div>
          </section>
        );
      })()}

      {/* Timeline */}
      {(() => {
        const T = {
          en: { eyebrow: 'Our Journey', title: '20 Years of Legal Excellence', desc: 'From a boutique Dubai practice to a trusted adviser for businesses across the UAE and GCC — our story is one of steady growth, deep expertise, and enduring client relationships.' },
          ar: { eyebrow: 'مسيرتنا', title: '20 عاماً من التميز القانوني', desc: 'من مكتب بوتيك في دبي إلى مستشار موثوق للشركات في الإمارات والخليج — قصتنا هي قصة نمو مستمر وخبرة عميقة وعلاقات دائمة.' },
          zh: { eyebrow: '奋斗历程', title: '二十载卓越法律服务', desc: '从迪拜的一家精品法务机构，发展为阿联酋与海合会地区各企业深受信赖的法律顾问顾问 —— 我们的发展史是一部稳步成长、深耕专业并与客户建立持久信任的奋斗史。' }
        }[lang] || { en: {} };
        return (
          <section className="section bg-[var(--surface)] fade-in" aria-labelledby="timeline-heading">
            <div className="container">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                <div className="lg:sticky lg:top-28">
                  <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4" id="timeline-heading">{T.title}</h2>
                  <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
                  <p className="text-[var(--text-secondary)] leading-relaxed">{T.desc}</p>
                </div>
                <div className="lg:col-span-2">
                  <div className="timeline">
                    {MILESTONES.map(m => {
                      const title = lang === 'zh' ? (m.titleZh || m.title) : m.title;
                      const desc = lang === 'zh' ? (m.descZh || m.desc) : m.desc;
                      return (
                        <div key={m.year} className="timeline-item">
                          <div className="timeline-year text-brand-gold font-bold text-xs uppercase tracking-wider mb-2">{m.year}</div>
                          <div className="timeline-title text-xl font-heading font-bold text-[var(--text-primary)] mb-2">{title}</div>
                          <div className="timeline-desc text-[var(--text-secondary)] leading-relaxed text-sm">{desc}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })()}

      {/* Values */}
      <section className="section bg-[var(--background)] fade-in">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{{ en: 'Our Values', ar: 'قيمنا', zh: '核心价值' }[lang] || 'Our Values'}</span>
            <h2 className="text-2xl md:text-3xl font-heading font-bold">{{ en: 'The Principles That Guide Us', ar: 'المبادئ التي توجهنا', zh: '指引我们前行的原则' }[lang] || ''}</h2>
            <div className="divider bg-brand-gold w-12 h-[2px] mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map(v => (
              <div key={v.title} className="card bg-[var(--surface)]/80 border border-[var(--color-border)] p-8 rounded-lg text-center">
                <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center font-heading text-lg font-bold text-brand-gold mx-auto mb-6">
                  {v.title[0]}
                </div>
                <h3 className="text-xl font-heading font-bold text-[var(--text-primary)] mb-3">{v.title}</h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Transition Section */}
      <section className="section bg-[var(--surface)] fade-in">
        <div className="container">
          <div className="bg-[var(--background)]/60 border border-[var(--color-border)] rounded-2xl p-12 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16">
            <div className="flex-1">
              <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-4">
                {lang === 'ar' ? 'فريقنا' : (lang === 'zh' ? '我们的团队' : 'Our Team')}
              </span>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-[var(--text-primary)] mb-4">
                {lang === 'ar' ? 'تعرف على الأشخاص وراء Lawgical' : (lang === 'zh' ? '认识 Lawgical 背后的核心人物' : 'Meet the People Behind Lawgical')}
              </h2>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed max-w-xl">
                {lang === 'ar' 
                  ? 'فريق من المحترفين القانونيين ذوي الخبرة الملتزمين بتقديم المشورة الاستراتيجية والخبرة العابرة للحدود وعلاقات العملاء الموثوقة.' 
                  : (lang === 'zh' 
                    ? '一支由经验丰富的法律专业人士组成的团队，致力于提供战略咨询、跨境专业知识和值得信赖的客户关系。' 
                    : 'A team of experienced legal professionals committed to delivering strategic counsel, cross-border expertise, and trusted client relationships.')}
              </p>
            </div>
            <div>
              <button 
                onClick={() => onNav('attorneys')}
                className="group relative inline-flex items-center gap-2 text-sm font-heading font-bold uppercase tracking-widest text-[var(--text-primary)] hover:text-brand-gold transition-colors py-2"
              >
                <span>{lang === 'ar' ? 'عرض فريقنا' : (lang === 'zh' ? '查看我们的团队' : 'View Our Team')}</span>
                <span className="transition-transform duration-300 group-hover:translate-x-2">→</span>
                <span className="absolute start-0 bottom-0 w-0 h-[1px] bg-brand-gold transition-all duration-300 group-hover:w-full"></span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section bg-[var(--background)] border-t border-[var(--color-border)] fade-in">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            {(() => {
              const T = {
                en: { eyebrow: 'Recognition', title: 'Awards & Rankings', desc: 'Our commitment to legal excellence has been recognised by leading international legal directories and regional advisory organizations.' },
                ar: { eyebrow: 'التقدير والجوائز', title: 'الجوائز والتصنيفات', desc: 'تم الاعتراف بالتزامنا بالتميز القانوني من قبل الأدلة القانونية الدولية الرائدة والمؤسسات الاستشارية الإقليمية.' },
                zh: { eyebrow: '业界认可', title: '荣誉奖项与评级', desc: '我们在法律服务领域的卓越承诺，赢得了全球领先的法律名录及区域顾问咨询机构的一致公认。' }
              }[lang] || { en: {} };
              return (
                <div>
                  <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
                  <h2 className="text-3xl font-heading font-bold text-[var(--text-primary)] mb-4">{T.title}</h2>
                  <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
                  <p className="text-[var(--text-secondary)] leading-relaxed text-sm">{T.desc}</p>
                </div>
              );
            })()}
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
              {awards.map(a => (
                <div key={a} className="p-6 border border-[var(--color-border)] bg-[var(--surface)]/60 rounded-lg text-sm text-[var(--text-secondary)] leading-relaxed flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-brand-gold flex-shrink-0"></div>
                  {a}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function PracticePage({ practiceAreas, lang }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPractice, setSelectedPractice] = useState(null);

  const categories = {
    en: [
      { key: 'all', label: 'All Areas' },
      { key: 'corporate', label: 'Corporate' },
      { key: 'litigation', label: 'Litigation' },
      { key: 'advisory', label: 'Advisory' },
      { key: 'property', label: 'Property & Finance' },
    ],
    ar: [
      { key: 'all', label: 'جميع المجالات' },
      { key: 'corporate', label: 'الشركات' },
      { key: 'litigation', label: 'التقاضي' },
      { key: 'advisory', label: 'الاستشارات' },
      { key: 'property', label: 'العقارات والتمويل' },
    ],
    zh: [
      { key: 'all', label: '全部领域' },
      { key: 'corporate', label: '公司法务' },
      { key: 'litigation', label: '诉讼争议' },
      { key: 'advisory', label: '顾问咨询' },
      { key: 'property', label: '房地产与金融' },
    ]
  }[lang] || categories.en;

  const filtered = activeCategory === 'all' ? practiceAreas : practiceAreas.filter(p => p.category === activeCategory);

  return (
    <main className="bg-[var(--background)] text-[var(--text-primary)]">
      {(() => {
        const T = {
          en: { eyebrow: 'What We Do', title: 'Our Practice Areas', desc: '16 specialised practice areas. One firm. Focused on delivering the legal expertise your business demands.' },
          ar: { eyebrow: 'ماذا نفعل', title: 'مجالات الممارسة لدينا', desc: '16 مجال ممارسة متخصص. مكتب واحد. يركز على تقديم الخبرة القانونية التي يتطلبها عملك.' },
          zh: { eyebrow: '业务版图', title: '我们的业务领域', desc: '16 个细分专业领域。一家顾问。专注于交付您企业所需的法律专长。' }
        }[lang] || { en: {} };
        return (
          <section className="section bg-[var(--surface)] pt-32 pb-24 border-b border-[var(--color-border)]">
            <div className="container">
              <div style={{ maxWidth: 640 }}>
                <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{T.eyebrow}</span>
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-[var(--text-primary)] mb-6">{T.title}</h1>
                <div className="divider bg-brand-gold w-12 h-[2px] mb-8"></div>
                <p className="text-[var(--text-secondary)] text-lg leading-relaxed">{T.desc}</p>
              </div>
            </div>
          </section>
        );
      })()}

      <section className="section bg-[var(--background)]">
        <div className="container">
          <div className="filter-tabs flex flex-wrap gap-2 mb-12" role="tablist">
            {categories.map(c => (
              <button 
                key={c.key} 
                className={`filter-tab segmented-chip ${activeCategory === c.key ? 'active' : ''}`} 
                onClick={() => setActiveCategory(c.key)} 
                role="tab" 
                aria-selected={activeCategory === c.key}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map(p => {
              const preview = (PRACTICE_PREVIEWS && PRACTICE_PREVIEWS[p.abbr]) || {};
              const activeLang = lang === 'zh' ? 'zh' : (lang === 'ar' ? 'ar' : 'en');
              const name = (preview.name && preview.name[activeLang]) || p.name;
              const summary = (preview.desc && preview.desc[activeLang]) || p.summary;
              const learnMoreBtn = { en: 'Learn More →', ar: 'عرض التفاصيل ←', zh: '了解更多 →' }[lang] || 'Learn More →';
              const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
              return (
                <div
                  key={p.id}
                  id={`practice-${slug}`}
                  onClick={() => setSelectedPractice(p)}
                  className="image-reveal-card h-72 p-8 flex flex-col justify-end group cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={name}
                  onKeyDown={e => e.key === 'Enter' && setSelectedPractice(p)}
                >
                  <img src={PRACTICE_IMAGES[p.id]} alt={name} className="image-reveal-bg" />
                  <div className="card-content">
                    <span className="text-brand-gold font-heading text-4xl font-extrabold opacity-40 block mb-2">{p.id < 10 ? `0${p.id}` : p.id}</span>
                    <h3 className="text-lg font-heading font-bold text-[var(--text-primary)] mb-2 group-hover:text-brand-gold transition-colors">{name}</h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-4 line-clamp-2">{summary}</p>
                    <span className="inline-block text-xs font-body font-bold text-brand-gold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                      {learnMoreBtn}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Practice Details Modal (Premium Interactive Bio/Desc) */}
      {selectedPractice && (
        <div 
          className="modal-overlay" 
          role="dialog" 
          aria-modal="true" 
          aria-label={selectedPractice.name} 
          onClick={e => { if (e.target === e.currentTarget) setSelectedPractice(null); }}
        >
          {(() => {
            const preview = (PRACTICE_PREVIEWS && PRACTICE_PREVIEWS[selectedPractice.abbr]) || {};
            const activeLang = lang === 'zh' ? 'zh' : (lang === 'ar' ? 'ar' : 'en');
            const name = (preview.name && preview.name[activeLang]) || selectedPractice.name;
            const desc = (preview.desc && preview.desc[activeLang]) || selectedPractice.description;
            const catLabel = {
              corporate: { en: 'Corporate', ar: 'الشركات', zh: '公司法务' },
              litigation: { en: 'Litigation', ar: 'التقاضي', zh: '诉讼争议' },
              advisory: { en: 'Advisory', ar: 'الاستشارات', zh: '顾问咨询' },
              property: { en: 'Property & Finance', ar: 'العقارات والتمويل', zh: '房地产与金融' }
            }[selectedPractice.category]?.[activeLang] || selectedPractice.category;
            const closeBtnText = { en: 'Close Details', ar: 'إغلاق التفاصيل', zh: '关闭详情' }[lang] || 'Close Details';
            return (
              <div className="modal-box glass-card border border-brand-gold/20 max-w-2xl bg-[var(--background)] text-[var(--text-primary)]">
                <div className="modal-close p-6 pb-0 flex justify-end bg-transparent sticky top-0 z-10">
                  <button className="modal-close-btn" onClick={() => setSelectedPractice(null)} aria-label="Close modal">✕</button>
                </div>
                <div className="p-8 pt-2">
                  <span className="text-brand-gold font-heading text-5xl font-extrabold opacity-40 block mb-4">
                    {selectedPractice.id < 10 ? `0${selectedPractice.id}` : selectedPractice.id}
                  </span>
                  <span className="eyebrow text-brand-gold text-xs uppercase tracking-widest block mb-2">{catLabel}</span>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6">{name}</h2>
                  <div className="divider bg-brand-gold w-12 h-[2px] mb-6"></div>
                  <p className="text-[var(--text-secondary)] text-base leading-relaxed mb-8">{desc}</p>
                  <div className="flex gap-4">
                    <button className="btn btn-primary bg-brand-gold hover:bg-brand-gold/90 text-brand-navy px-6 py-2.5 font-semibold text-xs tracking-wider uppercase" onClick={() => setSelectedPractice(null)}>
                      {closeBtnText}
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </main>
  );
}





