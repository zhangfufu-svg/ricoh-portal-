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
  const logoSrc = '/brand/ricoh-logo-cn-header.png';
  const logoStyle: React.CSSProperties = {
    height: Math.max(40, X * 1.6),
    width: 'auto',
    maxWidth: Math.max(240, X * 9),
    objectFit: 'contain',
    display: 'block',
    filter: variant === 'white' ? 'brightness(0) invert(1)' : undefined
  };

  const style: React.CSSProperties = {
    paddingLeft: X * 0.5,
    paddingRight: X * 0.5,
    paddingTop: X * 0.5,
    paddingBottom: X * 0.5,
    whiteSpace: 'nowrap'
  };

  return (
    <NavLink to="/" aria-label="Ricoh 理光" className={`select-none ${className ?? ''}`} style={style}>
      <img src={logoSrc} alt="RICOH 理光" style={logoStyle} />
    </NavLink>
  );
};

export default BrandLockup;
