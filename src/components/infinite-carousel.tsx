'use client';

import { PostCard } from './post-card';
import React, { useState, useRef, useEffect, useCallback } from 'react';

interface InfiniteCarouselProps {
  autoSlide?: boolean;
  autoSlideSpeed?: number;
  images?: string[];
  className?: string;
  children?: React.ReactNode;
}

const InfiniteCarousel = ({
  className,
  autoSlide = false,
  autoSlideSpeed = 0.2,
  images = [],
  children,
}: InfiniteCarouselProps) => {
  // --- CONFIGURATION ---

  const cardWidth = 208 + 16; // w-52 + gap-4

  // FIX 1: Convert children to array and calculate length based on what is available
  const childrenArray = React.Children.toArray(children);
  const hasChildren = childrenArray.length > 0;
  const totalCards = hasChildren ? childrenArray.length : images.length;

  const setWidth = totalCards * cardWidth;

  // FIX 2: Create a tripled array for children just like you did for images
  // We wrap in Fragment to avoid key duplication issues
  const tripledChildren = [...childrenArray, ...childrenArray, ...childrenArray].map(
    (child, index) => <React.Fragment key={index}>{child}</React.Fragment>
  );

  const tripleImages = [...images, ...images, ...images];

  // --- STATE ---
  const [offset, setOffset] = useState(-setWidth);
  const [isDragging, setIsDragging] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [startX, setStartX] = useState(0);

  const offsetRef = useRef(-setWidth);
  const requestRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateOffset = (newOffset: number) => {
    setOffset(newOffset);
    offsetRef.current = newOffset;
  };

  // --- BOUNDARY CHECK (Teleport Logic) ---
  const checkBounds = useCallback(
    (currentOffset: number) => {
      // Safety check to prevent crash if width is 0
      if (setWidth === 0) return currentOffset;

      let newOffset = currentOffset;

      if (newOffset >= -cardWidth) {
        newOffset -= setWidth;
      } else if (newOffset <= -(setWidth * 2) + cardWidth) {
        newOffset += setWidth;
      }

      return newOffset;
    },
    [cardWidth, setWidth]
  );

  // --- MOUSE / TOUCH HANDLERS ---
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    setIsDragging(true);
    setIsResetting(false);
    setStartX(e.pageX - containerRef.current.offsetLeft - offsetRef.current);
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    setIsDragging(true);
    setIsResetting(false);
    setStartX(e.touches[0].pageX - containerRef.current.offsetLeft - offsetRef.current);
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    updateOffset(x - startX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging || !containerRef.current) return;
    const x = e.touches[0].pageX - containerRef.current.offsetLeft;
    updateOffset(x - startX);
  };

  const handleDragEnd = () => {
    setIsDragging(false);

    if (!autoSlide) {
      const current = offsetRef.current;
      const cardIndex = Math.round(-current / cardWidth);
      const snappedOffset = -cardIndex * cardWidth;
      updateOffset(snappedOffset);
    }
  };

  // --- ANIMATION & TRANSITION LOGIC ---
  const handleTransitionEnd = () => {
    if (autoSlide) return;

    const currentOffset = offsetRef.current;
    const correctedOffset = checkBounds(currentOffset);

    if (correctedOffset !== currentOffset) {
      setIsResetting(true);
      updateOffset(correctedOffset);
    }
  };

  useEffect(() => {
    if (isResetting) {
      requestAnimationFrame(() => {
        setIsResetting(false);
      });
    }
  }, [isResetting]);

  useEffect(() => {
    if (!autoSlide || isDragging) return;

    const animate = () => {
      let newOffset = offsetRef.current - autoSlideSpeed;
      newOffset = checkBounds(newOffset);
      updateOffset(newOffset);
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current);
  }, [autoSlide, isDragging, autoSlideSpeed, checkBounds]);

  // --- RENDER ---
  return (
    <div className={'w-full h-full flex items-center justify-center ' + (className || '')}>
      <div className="w-full ">
        <div
          ref={containerRef}
          className="overflow-hidden p-6 relative"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleDragEnd}
          onMouseLeave={() => isDragging && handleDragEnd()}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleDragEnd}
        >
          <div
            className="flex gap-4"
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translateX(${offset}px)`,
              cursor: isDragging ? 'grabbing' : 'grab',
              transition:
                isDragging || (autoSlide && !isDragging) || isResetting
                  ? 'none'
                  : 'transform 0.3s ease-out',
            }}
          >
            {/* FIX 3: Render the tripled children array */}
            {hasChildren
              ? tripledChildren
              : tripleImages.map((src, index) => <PostCard key={index} src={src} />)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfiniteCarousel;
