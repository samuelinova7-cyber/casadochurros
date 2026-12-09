import React from 'react';

interface HeartParticle {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
}

const HEART_PARTICLES: HeartParticle[] = [
  { id: 1, left: '5%', size: 14, duration: '15s', delay: '0s', color: '#FF2E7E' },
  { id: 2, left: '12%', size: 10, duration: '18s', delay: '3s', color: '#FCE4EC' },
  { id: 3, left: '21%', size: 16, duration: '21s', delay: '1.5s', color: '#FFB300' },
  { id: 4, left: '30%', size: 12, duration: '16s', delay: '6s', color: '#E91E63' },
  { id: 5, left: '41%', size: 15, duration: '22s', delay: '2.2s', color: '#FF2E7E' },
  { id: 6, left: '50%', size: 11, duration: '17s', delay: '8s', color: '#FCE4EC' },
  { id: 7, left: '59%', size: 14, duration: '19s', delay: '4.5s', color: '#FFB300' },
  { id: 8, left: '68%', size: 12, duration: '15.5s', delay: '0.8s', color: '#E91E63' },
  { id: 9, left: '77%', size: 16, duration: '20s', delay: '5.5s', color: '#FF2E7E' },
  { id: 10, left: '85%', size: 11, duration: '16.5s', delay: '7.2s', color: '#FCE4EC' },
  { id: 11, left: '93%', size: 14, duration: '23s', delay: '2.8s', color: '#FFB300' },
  { id: 12, left: '17%', size: 13, duration: '24s', delay: '10s', color: '#FF2E7E' },
  { id: 13, left: '46%', size: 10, duration: '19.5s', delay: '11.5s', color: '#E91E63' },
  { id: 14, left: '73%', size: 13, duration: '21.5s', delay: '9.3s', color: '#FCE4EC' },
];

export const FloatingHearts: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {HEART_PARTICLES.map((heart) => (
        <span
          key={heart.id}
          className="animate-float-heart absolute top-0 select-none"
          style={{
            left: heart.left,
            animationDuration: heart.duration,
            animationDelay: heart.delay,
          }}
        >
          <svg
            width={heart.size}
            height={heart.size}
            viewBox="0 0 24 24"
            fill={heart.color}
            className="drop-shadow-[0_0_8px_rgba(255,46,126,0.45)]"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </span>
      ))}
    </div>
  );
};
