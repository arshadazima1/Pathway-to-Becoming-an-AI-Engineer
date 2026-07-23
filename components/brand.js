// Balanced Meal official brand mark (icon)
// Uses the uploaded logo asset exactly as provided — no recolor / no filters / no crop.
// Full lockup available via BrandFullLogo for footer / larger placements.

export function BrandMark({ className = 'h-9 w-9' }) {
  return (
    <img
      src="/brand/balanced-meal-icon.png"
      alt="Balanced Meal"
      width={200}
      height={200}
      draggable={false}
      className={`${className} object-contain select-none`}
      loading="eager"
      decoding="async"
    />
  )
}

export function BrandFullLogo({ className = 'h-16 w-auto' }) {
  return (
    <img
      src="/brand/balanced-meal-full.png"
      alt="Balanced Meal — Right Fuel For The Body"
      width={512}
      height={512}
      draggable={false}
      className={`${className} object-contain select-none`}
      loading="eager"
      decoding="async"
    />
  )
}

export function BrandLogo({ variant = 'dark', size = 'md', tagline = false, className = '' }) {
  const isDark = variant === 'dark'
  const markSize = size === 'lg' ? 'h-12 w-12' : size === 'sm' ? 'h-8 w-8' : 'h-10 w-10'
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
