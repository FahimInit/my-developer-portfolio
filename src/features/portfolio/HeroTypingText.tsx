'use client';

import { useEffect, useState } from 'react';

const PHRASES = [
  'Fast Web Apps.',
  'SaaS Dashboards.',
  'Business Websites.',
  'E-commerce Stores.',
] as const;

// Below this width the headline stays static so a half-typed word is never shown.
const ANIMATION_MIN_WIDTH_QUERY = '(min-width: 640px)';

export function HeroTypingText() {
  const [enabled, setEnabled] = useState(false);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState<string>(PHRASES[0]);
  const [phase, setPhase] = useState<'pausing' | 'deleting' | 'typing'>('pausing');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wide = window.matchMedia(ANIMATION_MIN_WIDTH_QUERY);

    const update = () => {
      const allowed = wide.matches && !reduced.matches;
      setEnabled(allowed);
      if (!allowed) {
        // Snap back to a complete phrase whenever animation is turned off.
        setText(PHRASES[0]);
        setPhraseIdx(0);
        setPhase('pausing');
      }
    };

    update();
    wide.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => {
      wide.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const target = PHRASES[phraseIdx] ?? PHRASES[0];
    let delay = 65;

    if (phase === 'pausing') {
      delay = 1900;
    } else if (phase === 'deleting') {
      delay = text.length === 0 ? 280 : 36;
    } else if (text === target) {
      delay = 1900;
    }

    const timer = window.setTimeout(() => {
      if (phase === 'pausing') {
        setPhase('deleting');
        return;
      }

      if (phase === 'deleting') {
        if (text.length > 0) {
          setText(target.slice(0, text.length - 1));
        } else {
          setPhraseIdx((prev) => (prev + 1) % PHRASES.length);
          setPhase('typing');
        }
        return;
      }

      if (text.length < target.length) {
        setText(target.slice(0, text.length + 1));
      } else {
        setPhase('deleting');
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [enabled, phase, phraseIdx, text]);

  return (
    <span className="block min-h-[1.15em] font-extrabold italic text-white">
      {/* Screen readers get one stable phrase instead of every keystroke. */}
      <span className="sr-only">{PHRASES[0]}</span>
      <span aria-hidden="true">{text}</span>
      <span
        aria-hidden="true"
        className="typing-caret ml-1 inline-block h-[0.86em] w-[3px] align-[-0.08em] rounded-full bg-[#3b82f6]"
      />
    </span>
  );
}
