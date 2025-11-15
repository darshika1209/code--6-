import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowRight, Leaf, Heart, Zap } from 'lucide-react'
import { Button } from "@/components/ui/button"

export default function Home() {
  const features = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Personalized Solutions",
      description: "Describe your health concern and receive yoga poses tailored specifically for you.",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Instant Relief",
      description: "Quick, simple home-based exercises and pranayama techniques you can do anytime.",
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Trusted Wisdom",
      description: "Backed by ancient Ayurveda and modern yoga research from certified institutions.",
    },
  ]

  const problems = ["Back Pain", "Stress & Anxiety", "Insomnia", "Digestion", "Flexibility", "Focus & Clarity"]

  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-accent/10 to-background py-20 md:py-32">
          <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                Heal Naturally with <span className="text-primary">Yoga</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Personalized yoga solutions for your physical and mental wellness. Chat with YogiBot to find specific
                poses, breathing exercises, and natural remedies tailored to your needs.
              </p>
              <Link href="/chat">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Start Your Healing Journey
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="fade-in">
              <img
                src="/person-practicing-yoga-meditation-in-peaceful-natu.jpg"
                alt="Person practicing yoga with peaceful nature background"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose YogaMe?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We combine ancient wisdom with modern wellness to help you find lasting solutions.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all"
                >
                  <div className="text-primary mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Common Problems Section */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              We Help With Common Concerns
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
              {problems.map((problem, i) => (
                <div
                  key={i}
                  className="p-4 rounded-lg bg-background border border-border text-center text-foreground font-medium hover:bg-primary/10 hover:border-primary transition-colors"
                >
                  {problem}
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link href="/chat">
                <Button size="lg" variant="outline">
                  Tell YogiBot Your Concern
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Transform Your Wellness?</h2>
            <p className="text-lg mb-8 opacity-90">
              Our AI-powered YogiBot is ready to guide you towards better health with personalized yoga solutions.
            </p>
            <Link href="/chat">
              <Button size="lg" className="bg-primary-foreground hover:bg-primary-foreground/90 text-primary">
                Chat with YogiBot Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
