import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { ArrowRight, CheckCircle2, Zap, Layout, Megaphone, BarChart3, Rocket } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow pt-32">
        {/* Hero Section */}
        <section className="px-4 max-w-7xl mx-auto text-center relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/10 blur-[120px] -z-10 rounded-full" />
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium mb-8">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            The Future of Entrepreneurship is Here
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent leading-[1.1]">
            Start Your Business <br /> in 10 Minutes with AI
          </h1>
          
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            Generate your business name, logo, website, marketing plan, pricing strategy, and launch kit instantly. Skip the months of setup and go live today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-14 px-8 text-lg">
              Start Free <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="secondary" size="lg" className="h-14 px-8 text-lg">
              View Demo
            </Button>
          </div>

          {/* Product Preview Glassmorphism */}
          <div className="mt-20 relative">
            <div className="glass aspect-video max-w-5xl mx-auto overflow-hidden shadow-2xl relative">
               <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent" />
               <div className="flex h-full">
                 <aside className="w-48 border-r border-white/5 p-4 hidden md:block">
                   <div className="h-4 w-32 bg-white/10 rounded mb-6" />
                   {[1,2,3,4,5].map(i => (
                     <div key={i} className="h-3 w-full bg-white/5 rounded mb-4" />
                   ))}
                 </aside>
                 <main className="flex-1 p-8">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 bg-primary/20 rounded-xl" />
                      <div>
                        <div className="h-4 w-40 bg-white/15 rounded mb-2" />
                        <div className="h-3 w-24 bg-white/5 rounded" />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      {[1,2,3].map(i => (
                        <div key={i} className="h-32 bg-white/5 rounded-xl border border-white/5" />
                      ))}
                    </div>
                    <div className="mt-8 h-48 bg-white/5 rounded-xl border border-white/5" />
                 </main>
               </div>
            </div>
            {/* Floating Badges */}
            <div className="absolute -top-6 -right-6 glass p-4 purple-glow hidden lg:block">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-primary w-5 h-5" />
                <span className="text-sm font-medium">Marketing Strategy Ready</span>
              </div>
            </div>
            <div className="absolute top-1/2 -left-12 glass p-4 purple-glow hidden lg:block">
              <div className="flex items-center gap-3">
                <Layout className="text-primary w-5 h-5" />
                <span className="text-sm font-medium">Website Published</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-32 px-4 max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Everything you need to launch</h2>
            <p className="text-muted text-lg">One platform, zero friction. From idea to reality.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="w-6 h-6 text-primary" />}
              title="AI Business Generator"
              description="Input your idea and get a full brand identity, mission, and vision in seconds."
            />
            <FeatureCard 
              icon={<Layout className="w-6 h-6 text-primary" />}
              title="Instant Website Builder"
              description="A professional, SEO-friendly website generated specifically for your business."
            />
            <FeatureCard 
              icon={<Megaphone className="w-6 h-6 text-primary" />}
              title="Marketing Launch Kit"
              description="30 days of social media posts, email campaigns, and a full launch checklist."
            />
            <FeatureCard 
              icon={<BarChart3 className="w-6 h-6 text-primary" />}
              title="Pricing & Finances"
              description="Competitor-aware pricing strategy and a dashboard to track your initial growth."
            />
            <FeatureCard 
              icon={<Rocket className="w-6 h-6 text-primary" />}
              title="Logo Generator"
              description="Unique vector logos and brand assets ready for social media and print."
            />
            <FeatureCard 
              icon={<CheckCircle2 className="w-6 h-6 text-primary" />}
              title="Business Plan PDF"
              description="Download a comprehensive business plan to show investors or partners."
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 font-bold text-xl">
             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span>Launchly<span className="text-primary">AI</span></span>
          </div>
          <div className="text-muted text-sm flex gap-8">
            <a href="#" className="hover:text-foreground">Twitter</a>
            <a href="#" className="hover:text-foreground">LinkedIn</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Privacy</a>
          </div>
          <p className="text-muted text-sm">© 2024 Launchly AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="glass p-8 hover:bg-white/5 transition-colors group">
      <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center mb-6 border border-white/10 group-hover:border-primary/50 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-muted leading-relaxed">{description}</p>
    </div>
  )
}
