export type Business = {
  id: string
  user_id: string
  name: string
  industry: string
  idea: string
  assets: BusinessAssets
  subscription_tier: 'free' | 'pro' | 'agency'
  status: 'draft' | 'published'
  created_at: string
}

export type BusinessAssets = {
  taglines: string[]
  mission: string
  vision: string
  brand_story: string
  brand_voice: string
  color_palette: {
    primary: string
    secondary: string
    accent: string
    background: string
  }
  website_copy: {
    hero: { title: string; subtitle: string; cta: string }
    features: Array<{ title: string; description: string }>
    about: string
    contact_email: string
  }
  marketing_plan: {
    strategy: string
    social_posts: {
      instagram: string[]
      twitter: string[]
    }
    launch_checklist: string[]
  }
  pricing: {
    suggested: Array<{ plan: string; price: string; features: string[] }>
  }
}
