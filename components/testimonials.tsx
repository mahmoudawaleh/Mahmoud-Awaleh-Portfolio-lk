import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Ahmed Hassan",
    position: "Director General, Ministry of Information",
    content:
      "Mahmoud's strategic communication expertise has transformed how we engage with the public. His creative approach and professional execution have significantly improved our institutional image.",
    rating: 5,
  },
  {
    name: "Fatima Ali",
    position: "Electoral Commissioner",
    content:
      "The voter ID design project was executed flawlessly. Mahmoud's attention to detail and understanding of our requirements resulted in a design that serves our democratic processes perfectly.",
    rating: 5,
  },
  {
    name: "Mohamed Abdi",
    position: "Transport Ministry Official",
    content:
      "Working with Mahmoud on the vehicle tax sticker design was exceptional. He delivered innovative solutions that met all our technical and aesthetic requirements while staying within budget.",
    rating: 5,
  },
]

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="border-t border-border py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Testimonials</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            What partners say about working together
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
            Feedback from colleagues and institutions on communication and design projects.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="relative h-full">
              <CardContent className="p-8">
                <figure className="flex h-full flex-col">
                <Quote className="absolute right-6 top-6 h-8 w-8 text-primary/20" aria-hidden="true" />

                <div className="flex" role="img" aria-label={`Rated ${testimonial.rating} out of 5`}>
                  {Array.from({ length: testimonial.rating }, (_, index) => (
                    <Star key={index} className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
                  ))}
                </div>

                <blockquote className="mt-5 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                  &ldquo;{testimonial.content}&rdquo;
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-sm font-semibold text-primary"
                  >
                    {initials(testimonial.name)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-foreground">{testimonial.name}</span>
                    <span className="block text-xs leading-relaxed text-muted-foreground">
                      {testimonial.position}
                    </span>
                  </span>
                </figcaption>
                </figure>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
