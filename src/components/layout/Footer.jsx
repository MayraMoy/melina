import { NAV_LINKS } from '../../constants/navigation'
import { OWNER_PROFILE } from '../../constants/portfolioData'

/**
 * Minimal editorial footer with quick section navigation and ownership.
 */
export function Footer() {
  return (
    <footer className="w-full bg-[#ffffff] border-t border-ink/10 py-8">
      <div className="mx-auto max-w-[1680px] px-5 sm:px-10 lg:px-[14%] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
        <p className="uppercase tracking-[0.16em] text-ink font-medium">
          {OWNER_PROFILE.fullName}
        </p>

        <ul className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="uppercase tracking-[0.12em] hover:text-crimson transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p>© {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
