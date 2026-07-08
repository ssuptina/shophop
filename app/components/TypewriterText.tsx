'use client';

import { useEffect, useState } from 'react';

interface TypewriterTextProps {
  text: string;
  speedMs?: number;
  className?: string;
}

export default function TypewriterText({ text, speedMs = 28, className }: TypewriterTextProps) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    setVisibleCount(0);

    const timer = window.setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= text.length) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [text, speedMs]);

  const isComplete = visibleCount >= text.length;

  return (
    <span className={className} aria-label={text}>
      {text.slice(0, visibleCount)}
      {!isComplete && <span className="inline-block ml-0.5 animate-pulse">|</span>}
    </span>
  );
}
