import { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, select, textarea, ' +
  '.project-card, .certificate-list-item, .project-website-pill, .gallery-img, .gallery-arrow';

export function useCursor(deps: unknown[]) {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = cursorDotRef.current;
    const ring = cursorRingRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let isHovered = false;
    let isMouseDown = false;
    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = Math.min(Math.max(e.clientX, 16), window.innerWidth - 16);
      mouseY = Math.min(Math.max(e.clientY, 16), window.innerHeight - 16);
      dot.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
    };

    const onMouseDown = () => { isMouseDown = true; };
    const onMouseUp   = () => { isMouseDown = false; };

    const render = () => {
      const ease = 0.15;
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;
      ring.style.transform =
        `translate3d(${ringX - 16}px, ${ringY - 16}px, 0) ` +
        `scale(${isHovered ? 1.4 : isMouseDown ? 0.8 : 1})`;
      animationFrameId = requestAnimationFrame(render);
    };

    const onMouseEnter = () => { isHovered = true;  ring.classList.add('hovered'); };
    const onMouseLeave = () => { isHovered = false; ring.classList.remove('hovered'); };

    const addHoverListeners = () => {
      document.querySelectorAll(INTERACTIVE_SELECTOR).forEach(el => {
        el.addEventListener('mouseenter', onMouseEnter);
        el.addEventListener('mouseleave', onMouseLeave);
      });
    };

    const removeHoverListeners = () => {
      document.querySelectorAll(INTERACTIVE_SELECTOR).forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
      });
    };

    const observer = new MutationObserver(() => {
      removeHoverListeners();
      addHoverListeners();
    });

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    observer.observe(document.body, { childList: true, subtree: true });
    addHoverListeners();
    render();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      removeHoverListeners();
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { cursorDotRef, cursorRingRef };
}
