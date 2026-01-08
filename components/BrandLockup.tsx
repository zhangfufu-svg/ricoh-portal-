import React from 'react';
import { NavLink } from 'react-router-dom';

type Variant = 'red' | 'black' | 'white';

interface BrandLockupProps {
  className?: string;
  x?: number;
  variant?: Variant;
}

const BrandLockup: React.FC<BrandLockupProps> = ({ className, x, variant = 'red' }) => {
  const [rx, setRx] = React.useState<number>(x ?? 28);
  React.useEffect(() => {
    const calc = () => {
      const w = typeof window !== 'undefined' ? window.innerWidth : 1280;
      const v = Math.max(20, Math.min(28, w * 0.03));
      setRx(x ?? v);
    };
    calc();
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', calc);
      return () => window.removeEventListener('resize', calc);
    }
  }, [x]);

  const X = rx;
  const colorWordmark = variant === 'red' ? 'text-ricoh-red' : variant === 'black' ? 'text-black' : 'text-white';
  const colorHan = colorWordmark;
  const colorTagline = variant === 'white' ? 'text-white' : 'text-ricoh-tagline';

  const style: React.CSSProperties = {
    paddingLeft: X * 0.6,
    paddingRight: X * 0.6,
    paddingTop: X * 0.6,
    paddingBottom: X * 0.6,
    whiteSpace: 'nowrap'
  };

  return (
    <NavLink to="/" aria-label="Ricoh 理光" className={`select-none ${className ?? ''}`} style={style}>
      <div className="flex items-baseline leading-none" style={{ columnGap: X * 0.15 }}>
        <span className={`font-sans font-bold ${colorWordmark}`} style={{ fontSize: X, lineHeight: 1 }}>RICOH</span>
        <span className={`font-sans font-bold ${colorHan}`} style={{ fontSize: X * 0.75, lineHeight: 1 }}>理光</span>
      </div>
      <div style={{ marginTop: X * 0.28 }}>
        <span className={`font-medium ${colorTagline}`} style={{ fontSize: Math.max(10, X * 0.34), lineHeight: 1.1 }}>imagine. change.</span>
      </div>
    </NavLink>
  );
};

export default BrandLockup;
