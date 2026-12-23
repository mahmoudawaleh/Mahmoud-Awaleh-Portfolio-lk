import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { blogPosts } from "@/lib/content"

export default function Blog() {
  return (
    <section id="blog" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Blog</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Insights and thoughts on communication strategy, design, public service, and the intersection of creativity
            and civic responsibility.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {blogPosts.map((post) => {
            const link = post.href ?? post.externalUrl
            const isExternal = Boolean(post.externalUrl)

            return (
              <Card key={post.slug} className="group relative overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="relative overflow-hidden">
                  {!post.image || post.image.startsWith("/placeholder") ? (
                    <div className="w-full h-48 bg-gradient-to-r from-[#171A1C] to-[#0F7C38] flex items-center justify-center">
                      <span className="text-white font-semibold">{post.category}</span>
                    </div>
                  ) : (
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={400}
                      height={250}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  )}
                  <div className="absolute top-4 left-4">
                    <Badge className={`${post.featured ? "bg-[#D4AF37] text-[#171A1C]" : "bg-purple-600 text-[#171A1C]"}`}>
                      {post.category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <Calendar className="w-4 h-4 mr-2" />
                    {post.dateLabel} • {post.readTime}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                    {link ? (
                      isExternal ? (
                        <a href={link} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
                          {post.title}
                        </a>
                      ) : (
                        <Link href={link} className="after:absolute after:inset-0">
                          {post.title}
                        </Link>
                      )
                    ) : (
                      post.title
                    )}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                  {link ? (
                    <span className="inline-flex items-center text-sm font-medium text-purple-600">
                      {isExternal ? "View External Link" : "Read More"}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </span>
                  ) : null}
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" asChild>
            <Link href="/blog">View All Posts</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
