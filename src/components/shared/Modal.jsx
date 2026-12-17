import React from 'react';
import { X } from 'lucide-react';

/**
 * Reusable accessible Modal Dialog (used for Reset Progress confirmation, etc.)
 */
export function Modal({ open, title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div className="feedback-overlay-backdrop" role="dialog" aria-modal="true" aria-label={title}>
      <div className="feedback-modal-card">
        <div className="w-full flex items-center justify-between">
          <h3 className="font-display text-xl sm:text-2xl text-white m-0">{title}</h3>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
        <p className="text-slate-200 text-sm sm:text-base font-bold leading-relaxed m-0">
          {message}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 w-full pt-2">
          <button type="button" onClick={onCancel} className="btn-secondary text-sm sm:text-base px-6 py-2.5">
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="btn-gold text-sm sm:text-base px-6 py-2.5"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
