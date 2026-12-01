import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  accentGlow?: string;
}

export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  accentGlow = 'rgba(53, 229, 255, 0.22)',
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, hovered: false });

  useEffect(() => {
    if (shouldReduceMotion) {
      setCanTilt(false);
      return;
    }
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    setCanTilt(Boolean(finePointer));
  }, [shouldReduceMotion]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 8;
    const rotateX = (0.5 - py) * 7;
    setTilt({ rotateX, rotateY, hovered: true });
  };

  const handleMouseLeave = () => {
    if (!canTilt) return;
    setTilt({ rotateX: 0, rotateY: 0, hovered: false });
  };

  const transformStyle = canTilt
    ? tilt.hovered
      ? `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(-3px) scale3d(1.012, 1.012, 1.012)`
      : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)'
    : undefined;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-all duration-300 ease-out active:scale-[0.99] ${className}`}
      style={{
        transform: transformStyle,
        boxShadow: tilt.hovered
          ? `0 18px 40px -18px ${accentGlow}, inset 0 1px 1px rgba(255, 255, 255, 0.22)`
          : 'inset 0 1px 1px rgba(255, 255, 255, 0.08)',
        willChange: canTilt ? 'transform' : undefined,
      }}
    >
      {children}
    </div>
  );
};
