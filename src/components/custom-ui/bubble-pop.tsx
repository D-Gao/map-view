/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React, { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { random } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const colors = ['#fdba74', '#fb923c', '#ef4444', '#fcd34d', '#ffffff'];

const BigBubblePop = ({
  children,
  redirectLink,
}: {
  children: React.ReactNode;
  redirectLink: string;
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const animationDelay = useMemo(() => random(0, 1), []);
  const [particles, setParticles] = useState<
    { id: number; x: number; y: number; color: string; rotation: number; size: number }[]
  >([]);

  const router = useRouter();

  const handlePop = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!isVisible) return;

      // Cancel any existing navigation timer from any bubble
      if ((window as any).bubbleNavigationTimer) {
        clearTimeout((window as any).bubbleNavigationTimer);
      }

      const particleCount = 30;
      const newParticles = [];

      for (let i = 0; i < particleCount; i++) {
        const angle = (i / particleCount) * 360;
        const jitter = random(-20, 20);
        const radian = ((angle + jitter) * Math.PI) / 180;
        const distance = random(300, 600);

        newParticles.push({
          id: i,
          x: Math.cos(radian) * distance,
          y: Math.sin(radian) * distance,
          color: colors[Math.floor(random(0, colors.length))],
          rotation: random(0, 720),
          size: random(10, 25),
        });
      }

      setParticles(newParticles);
      setIsVisible(false);

      // Store the new timer ID on window object
      (window as any).bubbleNavigationTimer = setTimeout(() => {
        router.push('/' + redirectLink);
        // Clean up after navigation
        (window as any).bubbleNavigationTimer = null;
      }, 800);

      setTimeout(() => {
        setIsVisible(true);
        setParticles([]);
      }, 2000);
    },
    [isVisible, router, redirectLink]
  );

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center">
        {/* Particles layer - positioned absolutely so they don't affect layout */}
        <div className="pointer-events-none absolute inset-0">
          <AnimatePresence>
            {!isVisible &&
              particles.map((p) => (
                <motion.div
                  key={p.id}
                  className="absolute rounded-full"
                  style={{
                    backgroundColor: p.color,
                    width: p.size,
                    height: p.size,
                    left: '50%',
                    top: '50%',
                    marginLeft: -p.size / 2,
                    marginTop: -p.size / 2,
                  }}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }}
                  animate={{
                    x: p.x,
                    y: p.y,
                    rotate: p.rotation,
                    scale: 0,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.8,
                    ease: 'easeOut',
                  }}
                />
              ))}
          </AnimatePresence>
        </div>

        {/* Bubble - always in DOM, just change opacity */}
        <motion.div
          onClick={handlePop}
          style={{
            opacity: isVisible ? 1 : 0,
            pointerEvents: isVisible ? 'auto' : 'none',
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            opacity: isVisible ? 1 : 0,
            scale: 1,
            y: [0, -10, 0],
            scaleX: [1, 1.05, 0.95, 1],
            scaleY: [1, 0.95, 1.05, 1],
          }}
          transition={{
            opacity: { duration: 0.1 },
            y: { repeat: Infinity, duration: 2, delay: animationDelay, ease: 'easeInOut' },
            scaleX: {
              repeat: Infinity,
              duration: 2.5,
              delay: animationDelay,
              ease: 'easeInOut',
            },
            scaleY: {
              repeat: Infinity,
              duration: 2.5,
              delay: animationDelay,
              ease: 'easeInOut',
            },
            default: { duration: 0.3 },
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default BigBubblePop;
