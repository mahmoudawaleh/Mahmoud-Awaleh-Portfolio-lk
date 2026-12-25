const institutions = [
  "Civil Service Commission",
  "Ministry of Information",
  "Electoral Commission",
  "Ministry of Transport",
  "Sports Commission",
  "Immigration Department",
]

export default function Clients() {
  return (
    <section id="clients" className="border-t border-border py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Institutions</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Trusted by public institutions across Somaliland
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Identity systems, security documents and publications delivered for government commissions, ministries and
            agencies.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {institutions.map((name) => (
            <li
              key={name}
              className="flex min-h-20 items-center gap-3 rounded-xl border border-border bg-card px-5 py-4"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-primary"
              >
                {name
                  .split(" ")
                  .map((word) => word[0])
                  .join("")
                  .slice(0, 3)}
              </span>
              <span className="text-sm font-medium leading-snug text-foreground">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
