/**
 * Editorial action link/button supporting primary (crimson) and secondary (outline) variants.
 */
export function ActionButton({
  href,
  onClick,
  children,
  variant = 'primary',
  className = '',
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 focus-visible:ring-offset-paper'

  const variantStyles = {
    primary:
      'bg-crimson text-paper hover:bg-crimson-dark shadow-sm hover:shadow-md',
    secondary:
      'border border-ink/25 text-ink hover:border-ink hover:bg-ink/5',
  }

  const combinedClassName = `${baseStyles} ${variantStyles[variant] ?? variantStyles.primary} ${className}`

  if (href) {
    return (
      <a href={href} onClick={onClick} className={combinedClassName}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={combinedClassName}>
      {children}
    </button>
  )
}
