// Balanced Meal wordmark: stylized lowercase "b" with an integrated leaf
// Renders in current color (uses currentColor for the mark and text)
export function BrandMark({ className = 'h-9 w-9', color }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="bmLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6f8a52" />
          <stop offset="100%" stopColor="#3d5230" />
        </linearGradient>
      </defs>
      {/* stem/bowl of b */}
      <path d="M22 10v33.5a12 12 0 1 0 6-10.4" stroke={color || 'url(#bmLeaf)'} strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* leaf growing from top of the stem */}
      <path d="M22 12c6-6 14-5.5 20 1-6 6-14 5.5-20-1z" fill={color || 'url(#bmLeaf)'} />
      <path d="M22 12c3 0 8 1 12 4" stroke="#faf7ec" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.7" />
    </svg>
  )
}

export function BrandLogo({ variant = 'dark', size = 'md', tagline = false, className = '' }) {
  const isDark = variant === 'dark'
  const markSize = size === 'lg' ? 'h-11 w-11' : size === 'sm' ? 'h-7 w-7' : 'h-9 w-9'
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <BrandMark className={markSize} />
      <div className="leading-none">
        <div className={`font-serif font-semibold tracking-tight ${size === 'lg' ? 'text-2xl' : 'text-xl'} ${isDark ? 'text-olive-deep' : 'text-cream'}`}>
          <span className="italic">b</span>alanced <span className="italic">meal</span>
        </div>
        {tagline && (
          <div className={`text-[9px] uppercase tracking-[0.28em] mt-1 ${isDark ? 'text-olive/70' : 'text-cream/70'}`}>Right Fuel For The Body</div>
        )}
      </div>
    </div>
  )
}
