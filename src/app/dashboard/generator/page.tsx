"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/Button"
import { Sparkles, ArrowRight, ArrowLeft, Target, Globe, DollarSign, Palette, Loader2 } from "lucide-react"

export default function GeneratorPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const [formData, setFormData] = useState({
    idea: "",
    industry: "",
    audience: "",
    budget: "",
    location: "Online",
    style: "Modern",
  })

  const nextStep = () => setStep(s => s + 1)
  const prevStep = () => setStep(s => s - 1)

  const handleGenerate = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      
      if (!response.ok) throw new Error('Failed to generate business data')
      
      const data = await response.json()
      
      // In a real app, we would save this to Supabase here
      localStorage.setItem('last_generated_business', JSON.stringify(data))
      
      // Redirect to the newly created business dashboard
      router.push('/dashboard/businesses/new-preview')
      
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-6" />
        <h2 className="text-2xl font-bold mb-2">Architecting your business...</h2>
        <p className="text-muted">Our AI is generating your brand, website, and marketing strategy.</p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4 flex items-center justify-center gap-3">
          <Sparkles className="text-primary w-8 h-8" /> AI Business Generator
        </h1>
        <p className="text-muted text-lg">Tell us your vision, and we'll build the rest.</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Progress Bar */}
      <div className="flex gap-2 mb-12">
        {[1, 2, 3].map((i) => (
          <div 
            key={i} 
            className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
              i <= step ? "bg-primary" : "bg-white/5"
            }`} 
          />
        ))}
      </div>

      <div className="glass p-8 md:p-12 relative overflow-hidden">
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div>
              <label className="block text-sm font-medium mb-3 text-muted">What's your business idea?</label>
              <textarea 
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 min-h-[120px] focus:outline-none focus:border-primary/50 transition-colors"
                placeholder="e.g. A subscription service for sustainably-sourced dog treats..."
                value={formData.idea}
                onChange={(e) => setFormData({...formData, idea: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-3 text-muted">Industry</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['Technology', 'E-commerce', 'Service', 'Food & Bev', 'Fashion', 'Education'].map(ind => (
                  <button 
                    key={ind}
                    onClick={() => setFormData({...formData, industry: ind})}
                    className={`p-3 rounded-lg border text-sm font-medium transition-all ${
                      formData.industry === ind ? "bg-primary/10 border-primary text-primary" : "bg-white/5 border-white/5 text-muted hover:border-white/20"
                    }`}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
             <div>
              <label className="block text-sm font-medium mb-3 text-muted flex items-center gap-2">
                <Target className="w-4 h-4" /> Target Audience
              </label>
              <input 
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-primary/50 transition-colors"
                placeholder="e.g. Eco-conscious pet owners aged 25-40"
                value={formData.audience}
                onChange={(e) => setFormData({...formData, audience: e.target.value})}
              />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-3 text-muted flex items-center gap-2">
                  <DollarSign className="w-4 h-4" /> Budget Range
                </label>
                <select 
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:outline-none focus:border-primary/50 transition-colors appearance-none"
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                >
                  <option value="">Select a range</option>
                  <option value="0-1k">$0 - $1,000</option>
                  <option value="1k-5k">$1,000 - $5,000</option>
                  <option value="5k+">$5,000+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-3 text-muted flex items-center gap-2">
                  <Globe className="w-4 h-4" /> Presence
                </label>
                <div className="flex gap-2">
                  {['Online', 'Physical', 'Hybrid'].map(loc => (
                    <button 
                      key={loc}
                      onClick={() => setFormData({...formData, location: loc})}
                      className={`flex-1 p-3 rounded-lg border text-sm font-medium transition-all ${
                        formData.location === loc ? "bg-primary/10 border-primary text-primary" : "bg-white/5 border-white/5 text-muted hover:border-white/20"
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
             <div>
              <label className="block text-sm font-medium mb-3 text-muted flex items-center gap-2">
                <Palette className="w-4 h-4" /> Brand Style
              </label>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'Minimalist', desc: 'Clean, spacious, modern' },
                  { name: 'Professional', desc: 'Trustworthy, corporate, solid' },
                  { name: 'Playful', desc: 'Energetic, friendly, vibrant' },
                  { name: 'Luxury', desc: 'Elegant, premium, sophisticated' },
                ].map(style => (
                  <button 
                    key={style.name}
                    onClick={() => setFormData({...formData, style: style.name})}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      formData.style === style.name ? "bg-primary/10 border-primary shadow-[0_0_15px_rgba(124,58,237,0.2)]" : "bg-white/5 border-white/5 hover:border-white/20"
                    }`}
                  >
                    <div className={formData.style === style.name ? "text-primary font-bold" : "font-semibold"}>{style.name}</div>
                    <div className="text-xs text-muted mt-1">{style.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mt-12 pt-8 border-t border-white/5">
          <Button 
            variant="ghost" 
            onClick={prevStep} 
            disabled={step === 1}
            className="disabled:opacity-0"
          >
            <ArrowLeft className="mr-2 w-4 h-4" /> Back
          </Button>
          
          {step < 3 ? (
            <Button onClick={nextStep} disabled={step === 1 && !formData.idea}>
              Continue <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          ) : (
            <Button onClick={handleGenerate} className="px-8 shadow-xl purple-glow" disabled={!formData.idea}>
              Generate My Business <Sparkles className="ml-2 w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
