import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export function CinematicVideoPlayer({ video, onClose, relatedVideos = [], onPlayVideo }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  if (!video || !mounted) return null;

  return createPortal(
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
    </div>,
    document.body
  );
}
