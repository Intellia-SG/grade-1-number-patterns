import React from 'react';

/**
 * Achievement / Stage Unlock Toast matching Grade 8 badge-toast styling.
 */
export function BadgeToast({ toast }) {
  if (!toast) return null;

  return (
    <div className="badge-toast" role="status">
      <span className="text-3xl">{toast.icon}</span>
      <div className="text-left">
        <div className="text-[11px] font-black tracking-wider uppercase text-[#ffd54f]">
          {toast.tag || 'STAGE UNLOCKED!'}
        </div>
        <div className="font-display text-sm sm:text-base text-white">{toast.title}</div>
      </div>
    </div>
  );
}
