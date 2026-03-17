'use client';
import { useEffect, useState } from 'react';

export function GlowEffect() {
  const [position, setPosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      className="glow-effect"
      style={{
        left: position.x,
        top: position.y,
        width: '200px',
        height: '200px',
        transform: 'translate(-50%, -50%)',
      }}
    />
  );
}
