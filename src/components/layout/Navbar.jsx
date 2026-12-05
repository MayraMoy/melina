import { useState } from 'react'
import { NAV_LINKS } from '../../constants/navigation'
import { OWNER_PROFILE } from '../../constants/portfolioData'
import { useNavbarScroll } from '../../hooks/useNavbarScroll'

/**
 * Minimal pure-white top navigation bar with permanent soft separation shadow,
 * desktop links on lg+, and collapsible hamburger drawer on mobile/tablet (<1024px).
 */
export function Navbar() {
  const isScrolled = useNavbarScroll(16)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 bg-paper border-b border-ink/8 transition-shadow duration-200 ${
        isScrolled
          ? 'shadow-[0_6px_24px_-4px_rgba(72,67,67,0.12)]'
          : 'shadow-[0_4px_18px_-4px_rgba(72,67,67,0.07)]'
      }`}
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-14 sm:h-16 max-w-[1680px] items-center justify-between gap-4 px-5 sm:px-10 lg:px-[14%]"
      >
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="whitespace-nowrap text-xs font-medium uppercase tracking-[0.2em] text-ink shrink-0"
        >
          {OWNER_PROFILE.shortName}
        </a>

        {/* Desktop links (lg+ so all 6 links always fit cleanly on one row) */}
        <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="group relative inline-block whitespace-nowrap py-1 text-xs xl:text-sm font-normal uppercase tracking-[0.14em] text-ink-black transition-colors duration-200 hover:text-crimson"
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-crimson transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile & tablet hamburger button */}
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-ink hover:bg-ink/5 transition-colors cursor-pointer shrink-0"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-5 w-5"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 6l12 12M18 6L6 18"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 7h16M4 12h16M4 17h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile & tablet collapsible menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-ink/10 bg-paper px-5 sm:px-10 py-4 shadow-[0_8px_20px_-6px_rgba(72,67,67,0.12)]">
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1.5 text-xs font-normal uppercase tracking-[0.16em] text-ink-black hover:text-crimson transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
