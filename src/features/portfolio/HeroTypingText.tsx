'use client';

import { useEffect, useState } from 'react';

const PHRASES = [
  'Digital Experiences.',
  'Fast Tradie Websites.',
  'Full-Stack Web Apps.',
  'High-Converting Sites.',
] as const;

export function HeroTypingText() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState<string>(PHRASES[0]);
  const [phase, setPhase] = useState<'pausing' | 'deleting' | 'typing'>('pausing');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
  }, [phase, phraseIdx, text]);

  return (
    <span className="block min-h-[1.15em] font-extrabold italic text-white">
      <span>{text}</span>
      <span
        aria-hidden="true"
        className="typing-caret ml-1 inline-block h-[0.86em] w-[3px] align-[-0.08em] rounded-full bg-[#3b82f6]"
      />
    </span>
  );
}
