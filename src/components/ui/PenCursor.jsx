'use client';

import React, { useState, useEffect } from 'react';

export default function PenCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hoverState, setHoverState] = useState(''); 
  const [tooltipText, setTooltipText] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const touch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    setIsTouchDevice(touch);
    if (touch) return;

    document.documentElement.classList.add('custom-cursor-active');

    const onMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };
    
    const onMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeaveWindow);
    
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeaveWindow);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;

    const onMouseOver = (e) => {
      const target = e.target;
      if (target.closest('[data-cursor-tooltip]')) {
        setHoverState('hovering-attorney');
        setTooltipText(target.closest('[data-cursor-tooltip]').getAttribute('data-cursor-tooltip') || 'View Bio');
      } else if (target.closest('button, .btn, .segmented-chip, .filter-tab, [role="button"]')) {
        setHoverState('hovering-button');
        setTooltipText('');
      } else if (target.closest('a, .nav-link, .mega-menu-link, .page-dot, .social-btn')) {
        setHoverState('hovering-link');
        setTooltipText('');
      } else {
        setHoverState('');
        setTooltipText('');
      }
    };

    document.addEventListener('mouseover', onMouseOver);

    return () => {
      document.removeEventListener('mouseover', onMouseOver);
    };
  }, [isTouchDevice]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div 
      className={`pen-cursor ${hoverState}`}
      style={{
        left: position.x,
        top: position.y
      }}
    >
      <div className="pen-cursor-inner">
        {/* A premium, elegant fountain pen nib icon. Wait, the default pointer hotspot is top-left (0,0) of the SVG wrapper. 
            So we should ensure the pen tip is at (0,0). We can use an SVG that points top-left. */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--brand-gold, #D4AF37)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translate(-2px, -2px)' }}>
          {/* Symmetrical geometric fountain pen nib */}
          <path d="M2 2 L 7 15 L 11 20 L 20 11 L 15 7 Z" />
          {/* Center split */}
          <path d="M2 2 L 10.5 10.5" />
          {/* Breather hole */}
          <circle cx="12" cy="12" r="1.5" />
        </svg>
      </div>
      {tooltipText && (
        <div className="pen-cursor-tooltip">{tooltipText}</div>
      )}
    </div>
  );
}
