/**
 * Balanced Glassmorphism background:
 * Soft pastel color clouds tuned to stay clearly visible without Night Light
 * while preserving crisp contrast for all Hero typography.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#fff5f5] via-[#fdf9f5] to-[#f7f2fc]"
    >
      {/* Rose-blush cloud echoing the red telephone */}
      <div className="absolute -top-16 right-[2%] h-[420px] w-[420px] sm:h-[560px] sm:w-[560px] rounded-full bg-gradient-to-br from-[#e67373]/46 to-[#f5a3a3]/40 blur-[56px] sm:blur-[72px]" />

      {/* Warm peach cloud on the left */}
      <div className="absolute top-[14%] -left-20 h-[400px] w-[400px] sm:h-[520px] sm:w-[520px] rounded-full bg-gradient-to-tr from-[#f2b279]/42 to-[#fad7b4]/45 blur-[56px] sm:blur-[72px]" />

      {/* Soft lavender-rose cloud at the bottom */}
      <div className="absolute -bottom-24 left-[26%] h-[400px] w-[400px] sm:h-[520px] sm:w-[520px] rounded-full bg-gradient-to-tr from-[#bf9ee6]/40 to-[#f2bcd6]/42 blur-[60px] sm:blur-[76px]" />

      {/* Frosted glassmorphism veil */}
      <div className="absolute inset-0 bg-white/32 backdrop-blur-xl backdrop-saturate-150" />

      {/* Subtle glass sheen and inner highlight */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-white/20 ring-1 ring-inset ring-white/75" />
    </div>
  )
}
