import { cn } from "@/lib/utils"

type PageIntroProps = {
  eyebrow: string
  title: string
  description: string
  meta?: string
  className?: string
}

export default function PageIntro({ eyebrow, title, description, meta, className }: PageIntroProps) {
  return (
    <header className={cn("border-b border-border pb-10", className)}>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">{eyebrow}</p>
      <h1 className="mt-4 max-w-3xl text-balance text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">{description}</p>
      {meta ? <p className="mt-6 text-xs uppercase tracking-[0.16em] text-muted-foreground">{meta}</p> : null}
    </header>
  )
}
