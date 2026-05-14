import { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    // Total splash duration: 600ms collision + 200ms glitch + 800ms hold + 400ms exit = 2s
    const timer = setTimeout(() => {
      document.body.style.overflow = '';
      setVisible(false);
      onComplete();
    }, 2000);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div className="splash-container">
      {/* Word Container with Impact Shake */}
      <div className="splash-word-group">
        <span className="splash-body">ELITE</span>
        <span className="splash-lab">GYM</span>
      </div>

      {/* Chromatic Glitch Overlay - flashes at impact moment */}
      <div className="splash-glitch-overlay" />

      {/* Impact Scanline */}
      <div className="splash-scanline" />
    </div>
  );
}
