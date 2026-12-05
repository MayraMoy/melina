import { NAV_LINKS } from '../../constants/navigation'
import { OWNER_PROFILE } from '../../constants/portfolioData'

/**
 * Clean editorial footer:
 * - Mobile/Tablet: structured top identity bar + left-aligned 2-column navigation list.
 * - Desktop (lg+): balanced single horizontal row.
 */
export function Footer() {
  return (
    <footer className="w-full bg-[#ffffff] border-t border-ink/10 py-8 sm:py-10">
      <div className="mx-auto max-w-[1680px] px-6 sm:px-10 lg:px-[14%] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 text-xs text-ink-muted">
        <div className="flex items-center justify-between border-b border-ink/10 pb-4 lg:border-none lg:pb-0">
          <p className="whitespace-nowrap uppercase tracking-[0.16em] text-ink font-semibold">
            {OWNER_PROFILE.fullName}
          </p>
          <p className="lg:hidden whitespace-nowrap text-ink-muted">
            © {new Date().getFullYear()}
          </p>
        </div>

        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:items-center gap-x-8 gap-y-2.5 lg:gap-7 text-left">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="inline-block whitespace-nowrap uppercase tracking-[0.14em] hover:text-crimson transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="hidden lg:block whitespace-nowrap">
          © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
