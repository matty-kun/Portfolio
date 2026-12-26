import { useEffect, useRef } from 'react';

/** Pixels to advance per animation frame (~60 fps) */
const SPEED = 0.5;

export function useGalleryScroll(hasGallery: boolean) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const targetScrollRef = useRef<number | null>(null);

  const scrollGallery = (direction: 'left' | 'right') => {
    const el = galleryRef.current;
    if (!el) return;
    
    // Initialize target from current exact position if no jump is in progress
    if (targetScrollRef.current === null) {
      targetScrollRef.current = el.scrollLeft;
    }
    
    targetScrollRef.current += (direction === 'left' ? -350 : 350);
  };

  useEffect(() => {
    if (!hasGallery) return;
    const el = galleryRef.current;
    if (!el) return;

    let exactScrollLeft = el.scrollLeft;

    const tick = () => {
      const half = el.scrollWidth / 2;
      if (half > 0) {
        if (targetScrollRef.current !== null) {
          // Smoothly interpolate towards the target (arrow button click)
          const diff = targetScrollRef.current - exactScrollLeft;
          if (Math.abs(diff) < 1) {
            exactScrollLeft = targetScrollRef.current;
            targetScrollRef.current = null;
          } else {
            exactScrollLeft += diff * 0.08;
          }
        } else {
          // Constant conveyor belt movement
          exactScrollLeft += SPEED;
        }

        // Seamless infinite wrap-around
        if (exactScrollLeft >= half) {
          exactScrollLeft -= half;
          if (targetScrollRef.current !== null) targetScrollRef.current -= half;
        } else if (exactScrollLeft < 0) {
          exactScrollLeft += half;
          if (targetScrollRef.current !== null) targetScrollRef.current += half;
        }

        el.scrollLeft = exactScrollLeft;

        // If the user manually scrolls (e.g. touch swipe), the actual scrollLeft 
        // will diverge from our exact tracker. Detect and sync it.
        // We check > 2 to account for subpixel rounding differences on some browsers.
        if (Math.abs(el.scrollLeft - exactScrollLeft) > 2) {
          exactScrollLeft = el.scrollLeft;
          targetScrollRef.current = null; // Cancel any ongoing jump animation
        }
      }
      
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [hasGallery]);

  return { galleryRef, scrollGallery };
}
