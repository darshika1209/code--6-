import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { CheckCircle2 } from 'lucide-react'

export const metadata = {
  title: "About YogaMe - Our Mission & Story",
  description: "Learn about YogaMe mission to bring ancient yoga wisdom to modern wellness.",
}

export default function About() {
  const values = [
    {
      title: "Ancient Wisdom",
      description: "We draw from thousands of years of yoga and Ayurveda traditions.",
    },
    {
      title: "Modern Science",
      description: "Our recommendations are backed by contemporary wellness research.",
    },
    {
      title: "Personalized Care",
      description: "Every individual is unique; we tailor solutions to your specific needs.",
    },
    {
      title: "Accessibility",
      description: "Yoga should be available to everyone, everywhere, anytime.",
    },
  ]

  const benefits = [
    "Simple home-based exercises",
    "Proven wellness benefits",
    "Natural breathing techniques",
    "Mental clarity and focus",
    "Physical flexibility and strength",
    "Reduced stress and anxiety",
    "Better sleep quality",
    "Improved digestion",
  ]

  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-secondary/15 to-background py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Story & Mission</h1>
            <p className="text-xl text-muted-foreground">
              Bringing ancient wisdom to modern wellness through personalized yoga guidance.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  YogaMe exists to bridge the gap between ancient healing practices and modern wellness needs. We
                  believe that everyone deserves access to personalized, evidence-backed yoga solutions.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Whether you're dealing with physical pain, mental stress, or simply seeking better health, we connect
                  you with the specific yoga poses, breathing techniques, and natural remedies that work best for your
                  unique situation.
                </p>
              </div>
              <img
                src="/peaceful-meditation-yoga-wellness.jpg"
                alt="YogaMe mission and values illustration"
                className="rounded-xl shadow-lg w-full"
              />
            </div>

            {/* Connection Between Body, Mind, and Healing */}
            <div className="bg-accent/10 rounded-xl p-8 md:p-12 border border-accent/20">
              <h3 className="text-2xl font-bold text-foreground mb-4">The Yoga Connection</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Yoga is far more than just physical exercise. It's a holistic practice that connects body, mind, and
                spirit through poses (asanas), breathing (pranayama), and mindfulness. This ancient system has been
                refined over millennia and is now backed by modern science, proving its effectiveness for both physical
                ailments and mental well-being.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Core Values</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, i) => (
                <div key={i} className="p-6 rounded-lg bg-background border border-border">
                  <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">The Benefits of Yoga</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="grid gap-6">
                {benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-lg text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
              <img
                src="/yoga-health-wellness-benefits.jpg"
                alt="Yoga benefits for health and wellness"
                className="rounded-xl shadow-lg w-full"
              />
            </div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">Our Philosophy</h2>
            <p className="text-lg leading-relaxed">
              {'"'}True wellness is not just the absence of disease, but a state of complete physical, mental, and spiritual
              well-being. Through personalized yoga guidance and natural wellness solutions, we empower you to take
              control of your health journey.{'"'}
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
