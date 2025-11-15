"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { useState } from "react"
import { Filter } from 'lucide-react'
import { Button } from "@/components/ui/button"
import Image from "next/image"

const asanas = [
  {
    id: 1,
    name: "Child's Pose",
    sanskrit: "Balasana",
    category: "Stress & Relaxation",
    difficulty: "Beginner",
    image: "/child-s-pose-yoga.jpg",
    benefits: ["Calms the nervous system", "Stretches lower back", "Reduces fatigue"],
    instructions:
      "Kneel on the floor, bring your big toes together, and sink your hips to your heels. Lower your forehead to the ground and extend your arms forward. Breathe deeply for 1-3 minutes.",
    duration: "1-3 minutes",
  },
  {
    id: 2,
    name: "Mountain Pose",
    sanskrit: "Tadasana",
    category: "Foundation & Focus",
    difficulty: "Beginner",
    image: "/mountain-pose-yoga-tadasana.jpg",
    benefits: ["Improves posture", "Builds focus", "Strengthens legs"],
    instructions:
      "Stand with feet hip-width apart, arms at sides. Distribute weight evenly across all four corners of your feet. Engage your thighs and extend your spine. Hold for 30 seconds to 1 minute.",
    duration: "30 seconds - 1 minute",
  },
  {
    id: 3,
    name: "Downward-Facing Dog",
    sanskrit: "Adho Mukha Svanasana",
    category: "Stress & Relaxation",
    difficulty: "Intermediate",
    image: "/downward-dog.png",
    benefits: ["Relieves stress", "Strengthens arms", "Improves circulation"],
    instructions:
      "Start on hands and knees. Press palms firmly and lift hips upward, forming an inverted V-shape. Keep your head relaxed between your arms. Hold for 30 seconds to 1 minute.",
    duration: "30 seconds - 1 minute",
  },
  {
    id: 4,
    name: "Cat-Cow Stretch",
    sanskrit: "Marjaryasana-Bitilasana",
    category: "Back Pain Relief",
    difficulty: "Beginner",
    image: "/cat-cow-stretch-yoga.jpg",
    benefits: ["Relieves back tension", "Improves spinal flexibility", "Aids digestion"],
    instructions:
      "Start on hands and knees. Inhale and drop your belly, lifting chest and gaze upward (Cow). Exhale and round your spine, tucking chin to chest (Cat). Flow between poses for 1-2 minutes.",
    duration: "1-2 minutes",
  },
  {
    id: 5,
    name: "Legs Up the Wall",
    sanskrit: "Viparita Karani",
    category: "Sleep & Relaxation",
    difficulty: "Beginner",
    image: "/legs-up-wall-yoga-pose.jpg",
    benefits: ["Promotes better sleep", "Reduces anxiety", "Improves circulation"],
    instructions:
      "Lie on your back with legs extended up against a wall, forming an L-shape. Relax your arms at your sides. Stay here for 5-15 minutes while breathing deeply.",
    duration: "5-15 minutes",
  },
  {
    id: 6,
    name: "Warrior I",
    sanskrit: "Virabhadrasana I",
    category: "Strength & Focus",
    difficulty: "Intermediate",
    image: "/warrior-pose-yoga-virabhadrasana.jpg",
    benefits: ["Builds confidence", "Strengthens legs", "Improves balance"],
    instructions:
      "Step left foot back, turn it 45 degrees. Bend your right knee and raise arms overhead. Keep chest open and gaze forward. Hold for 30-60 seconds per side.",
    duration: "30-60 seconds per side",
  },
  {
    id: 7,
    name: "Breathing Exercise",
    sanskrit: "Pranayama",
    category: "Mental Clarity",
    difficulty: "Beginner",
    image: "/pranayama-breathing-meditation-yoga.jpg",
    benefits: ["Reduces anxiety", "Increases oxygen", "Clears mind"],
    instructions:
      "Sit comfortably. Inhale deeply for 4 counts, hold for 4 counts, exhale for 4 counts. Repeat 10 times. This calms the nervous system.",
    duration: "5-10 minutes",
  },
  {
    id: 8,
    name: "Spinal Twist",
    sanskrit: "Ardha Matsyendrasana",
    category: "Digestion",
    difficulty: "Intermediate",
    image: "/spinal-twist-yoga-pose-ardha-matsyendrasana.jpg",
    benefits: ["Aids digestion", "Relieves lower back pain", "Detoxifies"],
    instructions:
      "Sit with legs extended. Bend right knee and place foot outside left thigh. Place left elbow on right knee and gently twist. Hold for 30-60 seconds per side.",
    duration: "30-60 seconds per side",
  },
]

const categories = [
  "All Poses",
  "Stress & Relaxation",
  "Back Pain Relief",
  "Foundation & Focus",
  "Sleep & Relaxation",
  "Strength & Focus",
  "Mental Clarity",
  "Digestion",
]

export default function AsanaLibrary() {
  const [selectedCategory, setSelectedCategory] = useState("All Poses")
  const [expandedPose, setExpandedPose] = useState<number | null>(null)

  const filteredAsanas =
    selectedCategory === "All Poses" ? asanas : asanas.filter((asana) => asana.category === selectedCategory)

  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-accent/10 to-background py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Asana Library</h1>
            <p className="text-lg text-muted-foreground">
              Explore our collection of yoga poses, categorized by wellness benefits and difficulty level.
            </p>
          </div>
        </section>

        {/* Category Filter */}
        <section className="bg-background py-8 md:py-12 border-b border-border">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex items-center gap-4 mb-4">
              <Filter className="w-5 h-5 text-primary" />
              <h2 className="font-semibold text-foreground">Filter by Category</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Asanas Grid */}
        <section className="py-12 md:py-16 bg-background">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-6">
              {filteredAsanas.map((asana) => (
                <div
                  key={asana.id}
                  className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all"
                >
                  <div className="relative w-full h-64 bg-muted">
                    <Image
                      src={asana.image || "/placeholder.svg"}
                      alt={asana.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground">{asana.name}</h3>
                        <p className="text-primary text-sm font-semibold">{asana.sanskrit}</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                          asana.difficulty === "Beginner"
                            ? "bg-accent/20 text-accent"
                            : asana.difficulty === "Intermediate"
                              ? "bg-primary/20 text-primary"
                              : "bg-red-500/20 text-red-600"
                        }`}
                      >
                        {asana.difficulty}
                      </span>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4">{asana.category}</p>

                    <div className="mb-4">
                      <h4 className="font-semibold text-foreground text-sm mb-2">Benefits:</h4>
                      <ul className="space-y-1">
                        {asana.benefits.map((benefit, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start">
                            <span className="text-primary mr-2">•</span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-4 text-sm">
                      <span className="text-muted-foreground">Duration: </span>
                      <span className="font-medium text-foreground">{asana.duration}</span>
                    </div>

                    <button
                      onClick={() => setExpandedPose(expandedPose === asana.id ? null : asana.id)}
                      className="w-full py-2 px-4 bg-primary/10 text-primary rounded-lg font-medium text-sm hover:bg-primary/20 transition-colors"
                    >
                      {expandedPose === asana.id ? "Hide Instructions" : "Show Instructions"}
                    </button>

                    {expandedPose === asana.id && (
                      <div className="mt-4 p-4 bg-muted rounded-lg border border-border">
                        <h4 className="font-semibold text-foreground mb-2">How to Practice:</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{asana.instructions}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-16 bg-secondary">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-secondary-foreground mb-4">Not Sure Which Pose to Do?</h2>
            <p className="text-lg text-secondary-foreground/80 mb-8">
              Chat with YogiBot to get personalized recommendations based on your specific health concerns.
            </p>
            <a href="/chat">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Chat with YogiBot
              </Button>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
