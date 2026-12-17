import React from 'react';
import { Delete, CheckCircle2 } from 'lucide-react';
import { playClick } from '../../audio.js';

/**
 * Grade 1 tactile Number Pad for Input-Based "Fill in the Missing Number" exercises.
 * Large finger-friendly hit targets (>= 48px) so kids on tablets/phones can enter numbers cleanly.
 */
export function NumberPadInput({ value = '', onChange, onSubmit, disabled = false, maxLength = 2 }) {
  const pressDigit = (d) => {
    if (disabled) return;
    playClick();
    if (value.length >= maxLength) return;
    onChange(`${value}${d}`);
  };

  const pressBackspace = () => {
    if (disabled || !value.length) return;
    playClick();
    onChange(value.slice(0, -1));
  };

  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-3">
      {/* Display Box */}
      <div className="w-full flex items-center justify-center gap-3">
        <div className="min-w-[120px] h-14 px-5 rounded-2xl bg-[#0e0626] border-2 border-cyan-400/60 flex items-center justify-center font-display text-3xl text-[#ffd54f] shadow-inner">
          {value || '?'}
        </div>

        <button
          type="button"
          onClick={pressBackspace}
          disabled={disabled || !value.length}
          aria-label="Backspace"
          className="h-14 px-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center cursor-pointer disabled:opacity-35 transition"
        >
          <Delete size={20} />
        </button>

        <button
          type="button"
          onClick={() => {
            playClick();
            onSubmit();
          }}
          disabled={disabled || !value.length}
          className="btn-gold h-14 px-6 text-base sm:text-lg"
        >
          <CheckCircle2 size={18} />
          <span>Check</span>
        </button>
      </div>

      {/* Tactile 0-9 Keys */}
      <div className="grid grid-cols-5 gap-2 w-full">
        {digits.map(d => (
          <button
            key={d}
            type="button"
            disabled={disabled}
            onClick={() => pressDigit(d)}
            className="h-12 rounded-xl bg-[#21124a] hover:bg-[#311c6b] border border-purple-300/35 hover:border-cyan-400 text-white font-display text-xl shadow-md cursor-pointer disabled:opacity-45 transition active:scale-95"
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  );
}
