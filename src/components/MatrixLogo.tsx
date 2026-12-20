interface MatrixMarkProps {
  className?: string;
  strokeColor?: string;
  tone?: 'dark' | 'light';
}

export function MatrixMark({
  className = 'h-7 w-7',
  strokeColor = '#FFFFFF',
  tone = 'dark',
}: MatrixMarkProps) {
  const topRightFill = tone === 'light' ? '#365A7D' : '#10263E';
  const dotNavy = tone === 'light' ? '#8BB6D6' : '#263E57';
  const rightFacet = tone === 'light' ? '#EEF2F5' : '#E3E7EA';
  const bottomRightFacet = tone === 'light' ? '#CFD6DC' : '#C8CFD5';
  const bottomLeftFacet = tone === 'light' ? '#F8FAFB' : '#ECEFF1';

  return (
    <svg
      viewBox="8 8 84 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="17.5" r="4.8" fill="#5B8DB1" />
      <circle cx="24" cy="28.6" r="3.2" fill="#4D7EA3" />
      <circle cx="34.2" cy="23.6" r="3.6" fill={dotNavy} />
      <g stroke={strokeColor} strokeWidth="1.9" strokeLinejoin="round">
        <polygon points="50,56.5 50,21.5 19.7,39" fill="#63975C" />
        <polygon points="50,56.5 19.7,39 19.7,74" fill="#7AB072" />
        <polygon points="50,56.5 50,21.5 80.3,39" fill={topRightFill} />
        <polygon points="50,56.5 80.3,39 80.3,74" fill={rightFacet} />
        <polygon points="50,56.5 80.3,74 50,91.5" fill={bottomRightFacet} />
        <polygon points="50,56.5 50,91.5 19.7,74" fill={bottomLeftFacet} />
      </g>
    </svg>
  );
}

interface MatrixLogoProps {
  tone?: 'dark' | 'light';
  showDescriptor?: boolean;
  compact?: boolean;
  className?: string;
}

export function MatrixLogo({
  tone = 'dark',
  showDescriptor = true,
  compact = false,
  className = '',
}: MatrixLogoProps) {
  const isLight = tone === 'light';
  const strokeColor = isLight ? '#0E2034' : '#FFFFFF';
  const titleColor = isLight ? 'text-white' : 'text-navy-800';
  const subColor = isLight ? 'text-white/80' : 'text-ink-secondary';
  const descColor = isLight ? 'text-white/60' : 'text-ink-muted';

  if (compact) {
    return (
      <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
        <MatrixMark className="h-8 w-8 shrink-0" strokeColor={strokeColor} tone={tone} />
        <span className="flex flex-col leading-none">
          <span className={`text-[15px] font-bold tracking-[0.06em] ${titleColor}`}>
            MATRIX
          </span>
          <span className={`mt-[2px] text-[8.5px] font-semibold tracking-[0.21em] ${subColor}`}>
            IT SOLUTIONS
          </span>
        </span>
      </span>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <MatrixMark className="h-11 w-11 shrink-0" strokeColor={strokeColor} tone={tone} />
      <div className="flex flex-col leading-none">
        <span className={`text-[1.45rem] font-bold tracking-[0.06em] ${titleColor}`}>
          MATRIX
        </span>
        <span className={`mt-1 text-[0.72rem] font-semibold tracking-[0.24em] ${subColor}`}>
          IT SOLUTIONS
        </span>
        {showDescriptor && (
          <span className={`mt-1.5 text-[0.55rem] font-medium tracking-[0.14em] uppercase ${descColor}`}>
            Comprehensive IT Services &amp; Sales
          </span>
        )}
      </div>
    </div>
  );
}
