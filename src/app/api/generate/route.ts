import { NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'mock_key',
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { idea, industry, audience, budget, location, style } = body

    if (!process.env.OPENAI_API_KEY) {
      console.warn("No OpenAI API Key found, returning mock data")
      return NextResponse.json(getMockBusinessData(idea, industry))
    }

    const prompt = `
      Create a complete business profile for a new startup.
      Idea: ${idea}
      Industry: ${industry}
      Target Audience: ${audience}
      Budget: ${budget}
      Location: ${location}
      Style: ${style}

      Return a JSON object with the following structure:
      {
        "names": ["Name 1", "Name 2", ... (20 names)],
        "taglines": ["Tagline 1", ... (10 taglines)],
        "mission": "...",
        "vision": "...",
        "brand_story": "...",
        "brand_voice": "...",
        "color_palette": { "primary": "#hex", "secondary": "#hex", "accent": "#hex", "background": "#hex" },
        "website_copy": {
          "hero": { "title": "...", "subtitle": "...", "cta": "..." },
          "features": [{ "title": "...", "description": "..." }, ...],
          "about": "..."
        },
        "marketing_plan": {
          "strategy": "...",
          "social_posts": { "instagram": ["..."], "twitter": ["..."] },
          "launch_checklist": ["..."]
        },
        "pricing": {
          "suggested": [{ "plan": "...", "price": "...", "features": ["..."] }]
        }
      }
    `

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [{ role: "system", content: "You are a world-class business consultant and brand strategist." }, { role: "user", content: prompt }],
      response_format: { type: "json_object" }
    })

    const data = JSON.parse(completion.choices[0].message.content || '{}')
    return NextResponse.json(data)

  } catch (error: any) {
    console.error("AI Generation Error:", error)
    return NextResponse.json({ error: "Failed to generate business data" }, { status: 500 })
  }
}

function getMockBusinessData(idea: string, industry: string) {
  return {
    names: [`${industry}Flow`, "SparkLaunch", "NexGen Ventures", "EliteEdge"],
    taglines: ["Innovation at scale", "Your future, simplified"],
    mission: `To revolutionize the ${industry} space with ${idea}.`,
    vision: "To be the global leader in accessible innovation.",
    brand_story: "Founded on a napkin in a coffee shop, we set out to change everything.",
    brand_voice: "Professional yet approachable, bold and innovative.",
    color_palette: { primary: "#7C3AED", secondary: "#1A1A1A", accent: "#A855F7", background: "#0B0B0B" },
    website_copy: {
      hero: { title: "The Next Big Thing is Here", subtitle: idea, cta: "Get Started" },
      features: [
        { title: "Fast", description: "Launched in minutes, not months." },
        { title: "Smart", description: "Powered by advanced intelligence." }
      ],
      about: "We believe in a world where anyone can start a business."
    },
    marketing_plan: {
      strategy: "Leverage social media and SEO for organic growth.",
      social_posts: { instagram: ["Post 1 content"], twitter: ["Post 1 content"] },
      launch_checklist: ["Choose name", "Generate logo", "Launch website"]
    },
    pricing: {
      suggested: [{ plan: "Basic", price: "$19/mo", features: ["Core features"] }]
    }
  }
}
