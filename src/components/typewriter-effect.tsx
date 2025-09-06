'use client';
import { useState, useEffect } from 'react';

type TypewriterEffectProps = {
  text: string;
  speed?: number;
};

export function TypewriterEffect({ text, speed = 50 }: TypewriterEffectProps) {
  const [displayedText, setDisplayedText] = useState('');
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, speed);

    return () => clearInterval(typingInterval);
  }, [text, speed]);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorVisible((vis) => !vis);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <span>
      {displayedText}
      <span
        className={`ml-1 inline-block h-[1.1em] w-[0.5em] -mb-[0.15em] bg-primary transition-opacity duration-300 ${
          cursorVisible ? 'opacity-100' : 'opacity-0'
        }`}
      ></span>
    </span>
  );
}
