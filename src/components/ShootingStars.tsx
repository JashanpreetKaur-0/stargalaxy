import React from 'react';

interface ShootingStarSpec {
  id: string;
  top: string;
  left: string;
  angle: string;
  travelX: string;
  travelY: string;
  duration: string;
  delay: string;
  tailWidth: string;
  headColor: string;
  tailColor: string;
}

const SHOOTING_STARS: ShootingStarSpec[] = [
  {
    id: 'comet-cyan',
    top: '12%',
    left: '8%',
    angle: '24deg',
    travelX: '420px',
    travelY: '190px',
    duration: '6.2s',
    delay: '0.6s',
    tailWidth: '120px',
    headColor: '#FFFFFF',
    tailColor: 'rgba(53, 229, 255, 0.72)',
  },
  {
    id: 'comet-pink',
    top: '22%',
    left: '62%',
    angle: '152deg',
    travelX: '-360px',
    travelY: '190px',
    duration: '7.4s',
    delay: '2.4s',
    tailWidth: '105px',
    headColor: '#FFFFFF',
    tailColor: 'rgba(255, 101, 199, 0.7)',
  },
  {
    id: 'comet-gold',
    top: '8%',
    left: '38%',
    angle: '28deg',
    travelX: '340px',
    travelY: '185px',
    duration: '5.8s',
    delay: '4.1s',
    tailWidth: '95px',
    headColor: '#FFF5D6',
    tailColor: 'rgba(255, 215, 120, 0.72)',
  },
  {
    id: 'comet-purple',
    top: '54%',
    left: '16%',
    angle: '22deg',
    travelX: '390px',
    travelY: '165px',
    duration: '8.1s',
    delay: '1.8s',
    tailWidth: '115px',
    headColor: '#FFFFFF',
    tailColor: 'rgba(130, 71, 255, 0.72)',
  },
  {
    id: 'comet-blue',
    top: '68%',
    left: '74%',
    angle: '156deg',
    travelX: '-380px',
    travelY: '170px',
    duration: '6.8s',
    delay: '3.5s',
    tailWidth: '110px',
    headColor: '#E8F3FF',
    tailColor: 'rgba(52, 120, 255, 0.75)',
  },
];

export const ShootingStars: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden select-none ${className}`}
    >
      {SHOOTING_STARS.map((star) => (
        <div
          key={star.id}
          className="absolute"
          style={{
            top: star.top,
            left: star.left,
            transform: `rotate(${star.angle})`,
          }}
        >
          <div
            className="animate-shooting-star opacity-0 flex items-center"
            style={
              {
                '--travel-x': star.travelX,
                '--travel-y': star.travelY,
                '--shoot-duration': star.duration,
                '--shoot-delay': star.delay,
              } as React.CSSProperties
            }
          >
            <span
              className="block h-[1.5px] rounded-full"
              style={{
                width: star.tailWidth,
                background: `linear-gradient(90deg, transparent 0%, ${star.tailColor} 78%, ${star.headColor} 100%)`,
              }}
            />
            <span
              className="block w-1.5 h-1.5 rounded-full shrink-0"
              style={{
                backgroundColor: star.headColor,
                boxShadow: `0 0 10px 2px ${star.tailColor}`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
