// Balanced Meal official brand mark (icon)
// Uses the uploaded logo asset exactly as provided — no recolor / no filters / no rotation.
// The container clips only the transparent padding baked into the PNG so the glyph
// renders at proper visual weight next to the wordmark. Logo itself is untouched.

export function BrandMark({ className = 'h-11 w-11' }) {
  return (
    <span className={`${className} inline-block relative overflow-hidden shrink-0`} aria-label="Balanced Meal logo">
      <img
        src="/brand/balanced-meal-icon.png"
        alt="Balanced Meal"
        draggable={false}
        decoding="async"
        loading="eager"
        className="absolute inset-[-14%] w-[128%] h-[128%] max-w-none object-contain select-none pointer-events-none"
      />
    </span>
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
  const markSize = size === 'lg' ? 'h-14 w-14' : size === 'sm' ? 'h-9 w-9' : 'h-11 w-11'
  const textSize = size === 'lg' ? 'text-2xl' : 'text-xl'
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <BrandMark className={markSize} />
      <div className="leading-none">
        <div className={`font-serif font-semibold tracking-tight ${textSize} ${isDark ? 'text-olive-deep' : 'text-cream'}`}>
          <span className="italic">b</span>alanced <span className="italic">meal</span>
        </div>
        {tagline && (
          <div className={`text-[9px] uppercase tracking-[0.28em] mt-1.5 font-medium ${isDark ? 'text-olive/70' : 'text-cream/70'}`}>Right Fuel For The Body</div>
        )}
      </div>
    </div>
  )
}
