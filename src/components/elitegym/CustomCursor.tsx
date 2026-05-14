import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show custom cursor on non-touch devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    // Add custom cursor class to body
    document.body.classList.add('custom-cursor-enabled');
    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = 
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') ||
        target.closest('a') ||
        target.classList.contains('cursor-click');
      setIsHovering(!!isClickable);
    };

    const onMouseLeave = () => {
      setIsHovering(false);
    };

    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 z-[99999] pointer-events-none"
      style={{
        marginLeft: isHovering ? '-10px' : '-12px',
        marginTop: isHovering ? '-10px' : '-12px',
        transition: 'margin 75ms linear',
      }}
    >
      {isHovering ? (
        /* Solid red square on clickable elements */
        <div 
          className="w-5 h-5 bg-[#DC2626]"
          style={{ transition: 'transform 75ms linear' }}
        />
      ) : (
        /* Geometric crosshair default */
        <div className="relative w-6 h-6">
          {/* Horizontal line */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-white -translate-y-1/2" />
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 h-full w-px bg-white -translate-x-1/2" />
          {/* Center dot */}
          <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-[#DC2626] -translate-x-1/2 -translate-y-1/2" />
        </div>
      )}
    </div>
  );
}
