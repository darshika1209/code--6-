import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ExternalLink, BookOpen, Play, Users } from "lucide-react"

export const metadata = {
  title: "Resources - YogaMe Wellness Hub",
  description: "Trusted yoga articles, research, and resources from certified institutions and wellness experts.",
}

export default function Resources() {
  const articles = [
    {
      title: "The Science Behind Yoga for Back Pain",
      source: "Yoga Journal",
      category: "Research",
      link: "#",
      description: "Discover how yoga poses specifically target back pain through evidence-based studies.",
    },
    {
      title: "Pranayama: The Art of Breathing for Stress Relief",
      source: "International Journal of Yoga",
      category: "Breathing",
      link: "#",
      description: "Learn how different breathing techniques can significantly reduce anxiety and stress.",
    },
    {
      title: "Ayurveda and Yoga: The Complete Wellness System",
      source: "Isha Foundation",
      category: "Ayurveda",
      link: "#",
      description: "Understanding how Ayurvedic principles complement yoga practice for holistic wellness.",
    },
  ]

  const youtubeChannels = [
    {
      name: "Yoga with Adriene",
      description: "Free yoga classes for all levels, focusing on healing and wellness.",
      subscribers: "10M+",
    },
    {
      name: "Isha Foundation",
      description: "Authentic yoga techniques and meditations from a certified source.",
      subscribers: "2M+",
    },
    {
      name: "Yoga Journal",
      description: "Expert-led yoga tutorials and wellness guidance.",
      subscribers: "1.5M+",
    },
  ]

  const certifications = [
    {
      name: "Yoga Alliance",
      description: "International standards for yoga teacher training and certification.",
      website: "yogaalliance.org",
    },
    {
      name: "International Association of Yoga Therapists",
      description: "Research-backed yoga therapy for health conditions.",
      website: "iayt.org",
    },
    {
      name: "Isha Foundation",
      description: "Traditional yoga education grounded in ancient wisdom.",
      website: "ishalife.com",
    },
  ]

  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-secondary/15 to-background py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Resources & References</h1>
            <p className="text-lg text-muted-foreground">
              Trusted articles, research, and guidance from certified yoga institutions and wellness experts.
            </p>
          </div>
        </section>

        {/* Articles Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="w-6 h-6 text-primary" />
              <h2 className="text-3xl font-bold text-foreground">Research & Articles</h2>
            </div>
            <div className="space-y-6">
              {articles.map((article, i) => (
                <div key={i} className="p-6 bg-card border border-border rounded-lg hover:shadow-lg transition-all">
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{article.title}</h3>
                      <p className="text-sm text-muted-foreground">{article.source}</p>
                    </div>
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full whitespace-nowrap">
                      {article.category}
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4">{article.description}</p>
                  <a
                    href={article.link}
                    className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium text-sm"
                  >
                    Read Article <ExternalLink size={14} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* YouTube Channels Section */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <Play className="w-6 h-6 text-primary" />
              <h2 className="text-3xl font-bold text-foreground">Recommended Channels</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {youtubeChannels.map((channel, i) => (
                <div key={i} className="p-6 bg-background rounded-lg border border-border">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{channel.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{channel.description}</p>
                  <p className="text-xs font-medium text-primary">{channel.subscribers} Subscribers</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4">
            <div className="flex items-center gap-3 mb-8">
              <Users className="w-6 h-6 text-primary" />
              <h2 className="text-3xl font-bold text-foreground">Trusted Organizations</h2>
            </div>
            <div className="space-y-6">
              {certifications.map((cert, i) => (
                <div key={i} className="p-6 bg-card border border-border rounded-lg">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{cert.name}</h3>
                  <p className="text-muted-foreground mb-4">{cert.description}</p>
                  <a
                    href={`https://${cert.website}`}
                    className="text-primary hover:text-primary/80 text-sm font-medium flex items-center gap-2"
                  >
                    Visit {cert.website} <ExternalLink size={14} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Resources */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-foreground mb-8">Additional Resources</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-background rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-3">Scientific Research</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Yoga for Pain Management</li>
                  <li>• Effects of Pranayama on Mental Health</li>
                  <li>• Ayurvedic Approaches to Wellness</li>
                  <li>• Meditation and Brain Function Studies</li>
                </ul>
              </div>
              <div className="p-6 bg-background rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-3">Getting Started</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Finding a Qualified Yoga Teacher</li>
                  <li>• Creating Your Home Practice Space</li>
                  <li>• Building a Daily Routine</li>
                  <li>• Tracking Your Wellness Progress</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
