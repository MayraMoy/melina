/**
 * Renders the circular logo image for an application in HABILIDADES.
 */
export function SkillIcon({ logo, name }) {
  return (
    <img
      src={logo}
      alt={name}
      draggable={false}
      className="h-6 w-6 sm:h-7 sm:w-7 rounded-full object-cover shrink-0"
    />
  )
}
