/**
 * Visual-only service card displaying the taller service image cleanly.
 */
export function ServiceCard({ service, index = 0, isVisible = true, className = '' }) {
  return (
    <article
      className={`group overflow-hidden rounded-2xl border-[1.5px] border-ink/25 bg-[#ffffff] shadow-[0_18px_45px_-16px_rgba(72,67,67,0.24)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-crimson/45 hover:shadow-[0_24px_55px_-16px_rgba(72,67,67,0.28)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
      style={{ transitionDelay: `${120 + index * 100}ms` }}
    >
      <div className="aspect-[9/14] w-full overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </article>
  )
}
