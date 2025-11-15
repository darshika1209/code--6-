const yogaPoseDatabase = {
  "back pain": {
    poses: ["Child's Pose", "Cat-Cow Stretch", "Spinal Twist"],
    benefits:
      "These poses gently stretch and strengthen the back muscles, improving spinal alignment and reducing tension.",
    techniques: "Practice each pose for 5-10 breaths, focusing on slow, mindful breathing.",
  },
  stress: {
    poses: ["Legs-Up-Wall", "Child's Pose", "Breathing Exercises"],
    benefits:
      "These calming poses activate the parasympathetic nervous system, helping your body relax and release stress.",
    techniques: "Spend 10 minutes in Legs-Up-Wall pose while practicing deep belly breathing.",
  },
  anxiety: {
    poses: ["Mountain Pose", "Breathing Exercises", "Meditation"],
    benefits: "Grounding poses and pranayama techniques help anchor your mind and calm anxious thoughts.",
    techniques: "Try the 4-7-8 breathing technique: inhale for 4 counts, hold for 7, exhale for 8.",
  },
  insomnia: {
    poses: ["Legs-Up-Wall", "Child's Pose", "Corpse Pose"],
    benefits: "Restorative poses before bed signal to your body that it is time to rest and sleep.",
    techniques: "Practice 15-20 minutes before bedtime to prepare your mind and body for sleep.",
  },
  flexibility: {
    poses: ["Cat-Cow Stretch", "Downward Dog", "Warrior One"],
    benefits: "Regular stretching gradually increases your range of motion and improves joint flexibility.",
    techniques: "Hold each stretch for 30 seconds to 1 minute without bouncing.",
  },
  digestion: {
    poses: ["Spinal Twist", "Child's Pose", "Cat-Cow Stretch"],
    benefits: "Twisting poses massage internal organs and stimulate the digestive system.",
    techniques: "Practice these poses 30 minutes after eating to aid digestion.",
  },
  focus: {
    poses: ["Mountain Pose", "Warrior One", "Breathing Exercises"],
    benefits: "Grounding poses and pranayama enhance mental clarity and concentration.",
    techniques: "Begin with 5 minutes of deep breathing to center your mind before work.",
  },
  energy: {
    poses: ["Warrior One", "Mountain Pose", "Breathing Exercises"],
    benefits: "Activating poses and energizing breath work boost circulation and mental alertness.",
    techniques: "Practice these poses in the morning to energize your day.",
  },
  default: {
    poses: ["Mountain Pose", "Child's Pose", "Breathing Exercises"],
    benefits: "These fundamental poses and breathing techniques form the foundation of yoga practice.",
    techniques: "Start with gentle, mindful practice and gradually increase intensity.",
  },
}

function generateYogaResponse(userMessage: string): string {
  const messageLower = userMessage.toLowerCase()

  // Find matching yoga topic
  let matchedTopic = "default"
  for (const topic of Object.keys(yogaPoseDatabase)) {
    if (topic !== "default" && messageLower.includes(topic)) {
      matchedTopic = topic
      break
    }
  }

  const recommendation = yogaPoseDatabase[matchedTopic as keyof typeof yogaPoseDatabase] || yogaPoseDatabase.default

  return `I understand you are dealing with ${matchedTopic}. Here is my recommendation:

**Recommended Yoga Poses:**
${recommendation.poses.map((pose) => `• ${pose}`).join("\n")}

**How These Help:**
${recommendation.benefits}

**How to Practice:**
${recommendation.techniques}

Remember to listen to your body and never push into pain. If your symptoms persist, please consult a healthcare professional. Would you like more detailed instructions for any of these poses?`
}

export async function POST(request: Request) {
  try {
    const { userMessage, conversationHistory } = await request.json()

    const response = generateYogaResponse(userMessage)

    return Response.json({ response })
  } catch (error) {
    console.error("YogiBot API Error:", error)
    return Response.json({ error: "Failed to process your request" }, { status: 500 })
  }
}
