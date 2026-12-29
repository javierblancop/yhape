import React from 'react';

interface ChristmasGarlandProps {
  className?: string;
  variant?: 'top-banner' | 'corner-left' | 'corner-right' | 'card-border';
}

/**
 * Guirnalda festiva de Fin de Año (dorada, con fuegos artificiales y uvas).
 * Mantiene el mismo nombre, API y variantes que la versión navideña.
 */
export const ChristmasGarland: React.FC<ChristmasGarlandProps> = ({
  className = 'w-full h-8',
  variant = 'top-banner',
}) => {
  if (variant === 'corner-right') {
    return (
      <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full filter drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
          {/* Cinta dorada en la esquina */}
          <path d="M120 0 Q72 22 54 60 Q34 92 0 104" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M120 0 Q78 28 66 76 Q58 100 18 120" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />

          {/* Fuegos artificiales dorados */}
          <g stroke="#fcd34d" strokeWidth="2" strokeLinecap="round">
            <path d="M92 34 L92 18 M92 34 L102 22 M92 34 L82 22 M92 34 L106 32 M92 34 L78 32" />
          </g>
          <g stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round">
            <path d="M58 62 L58 48 M58 62 L66 52 M58 62 L50 52 M58 62 L70 60 M58 62 L46 60" />
          </g>
          <g stroke="#fde68a" strokeWidth="1.6" strokeLinecap="round">
            <path d="M32 88 L32 76 M32 88 L39 79 M32 88 L25 79 M32 88 L42 86 M32 88 L22 86" />
          </g>

          {/* Racimos de uvas de la suerte */}
          <g fill="#7c3aed" stroke="#fde68a" strokeWidth="1">
            <circle cx="88" cy="52" r="3.4" /><circle cx="94" cy="56" r="3.4" /><circle cx="82" cy="57" r="3.4" />
            <circle cx="88" cy="62" r="3.4" /><circle cx="74" cy="64" r="3.2" /><circle cx="80" cy="69" r="3.2" />
          </g>
          <g fill="#8b5cf6" stroke="#fde68a" strokeWidth="1">
            <circle cx="46" cy="78" r="3" /><circle cx="52" cy="82" r="3" /><circle cx="40" cy="83" r="3" />
            <circle cx="46" cy="88" r="3" />
          </g>

          {/* Estrella dorada */}
          <path d="M108 8 L110 13 L115 14 L111 18 L112 23 L108 20 L104 23 L105 18 L101 14 L106 13 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="0.8" />
        </svg>
      </div>
    );
  }

  if (variant === 'corner-left') {
    return (
      <div className={`pointer-events-none select-none scale-x-[-1] ${className}`} aria-hidden="true">
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full filter drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
          <path d="M120 0 Q72 22 54 60 Q34 92 0 104" stroke="#b45309" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M120 0 Q78 28 66 76 Q58 100 18 120" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" />

          <g stroke="#fcd34d" strokeWidth="2" strokeLinecap="round">
            <path d="M92 34 L92 18 M92 34 L102 22 M92 34 L82 22 M92 34 L106 32 M92 34 L78 32" />
          </g>
          <g stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round">
            <path d="M58 62 L58 48 M58 62 L66 52 M58 62 L50 52 M58 62 L70 60 M58 62 L46 60" />
          </g>
          <g stroke="#fde68a" strokeWidth="1.6" strokeLinecap="round">
            <path d="M32 88 L32 76 M32 88 L39 79 M32 88 L25 79 M32 88 L42 86 M32 88 L22 86" />
          </g>

          <g fill="#7c3aed" stroke="#fde68a" strokeWidth="1">
            <circle cx="88" cy="52" r="3.4" /><circle cx="94" cy="56" r="3.4" /><circle cx="82" cy="57" r="3.4" />
            <circle cx="88" cy="62" r="3.4" /><circle cx="74" cy="64" r="3.2" /><circle cx="80" cy="69" r="3.2" />
          </g>
          <g fill="#8b5cf6" stroke="#fde68a" strokeWidth="1">
            <circle cx="46" cy="78" r="3" /><circle cx="52" cy="82" r="3" /><circle cx="40" cy="83" r="3" />
            <circle cx="46" cy="88" r="3" />
          </g>

          <path d="M108 8 L110 13 L115 14 L111 18 L112 23 L108 20 L104 23 L105 18 L101 14 L106 13 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="0.8" />
        </svg>
      </div>
    );
  }

  // Guirnalda superior de Fin de Año
  return (
    <div className={`pointer-events-none select-none flex items-center justify-between overflow-hidden ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="w-full h-full filter drop-shadow-sm">
        {/* Cinta dorada ondulada */}
        <path d="M0 5 Q 125 35, 250 5 Q 375 35, 500 5 Q 625 35, 750 5 Q 875 35, 1000 5" stroke="#b45309" strokeWidth="4" fill="none" />
        <path d="M0 8 Q 125 38, 250 8 Q 375 38, 500 8 Q 625 38, 750 8 Q 875 38, 1000 8" stroke="#f59e0b" strokeWidth="3" fill="none" />

        {/* Uvas de la suerte en los valles */}
        <circle cx="125" cy="36" r="5.5" fill="#7c3aed" stroke="#fde68a" strokeWidth="1" />
        <circle cx="375" cy="36" r="5.5" fill="#8b5cf6" stroke="#fde68a" strokeWidth="1" />
        <circle cx="625" cy="36" r="5.5" fill="#7c3aed" stroke="#fde68a" strokeWidth="1" />
        <circle cx="875" cy="36" r="5.5" fill="#8b5cf6" stroke="#fde68a" strokeWidth="1" />

        {/* Estrellas doradas en las crestas */}
        <circle cx="250" cy="6" r="4" fill="#fbbf24" />
        <circle cx="500" cy="6" r="4" fill="#fbbf24" />
        <circle cx="750" cy="6" r="4" fill="#fbbf24" />
      </svg>
    </div>
  );
};
