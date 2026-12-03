import React from 'react';

interface BrandMarkProps {
  variant?: 'wordmark' | 'stacked';
  theme?: 'light' | 'dark';
  showEst?: boolean;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'wordmark',
  theme = 'light',
  showEst = false,
  className = '',
}) => {
  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-start select-none ${className}`}>
        <img
          src={
            theme === 'dark'
              ? '/images/logo-stacked-alabaster.png'
              : '/images/logo-stacked-ink.png'
          }
          alt="sportsman logotipo"
          className="w-full h-auto object-contain"
        />
      </div>
    );
  }

  return (
    <span className={`inline-flex items-baseline gap-2.5 select-none ${className}`}>
      <span
        className={`text-[1.35rem] font-bold tracking-[-0.055em] leading-none lowercase ${
          theme === 'dark' ? 'text-[#F6F5F2]' : 'text-[#141413]'
        }`}
      >
        sportsman
      </span>
      {showEst && (
        <span
          className={`font-mono text-[10px] tracking-[0.18em] uppercase ${
            theme === 'dark' ? 'text-[#F6F5F2]/55' : 'text-[#141413]/45'
          }`}
        >
          EST. 1893
        </span>
      )}
    </span>
  );
};
