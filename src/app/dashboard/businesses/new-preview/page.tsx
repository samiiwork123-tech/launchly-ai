"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/Button"
import { Globe, Palette, Megaphone, FileText, Download, Rocket, Edit2, Layout, Check, ExternalLink } from "lucide-react"

export default function BusinessPreview() {
  const [data, setData] = useState<any>(null)
  const [activeTab, setActiveTab] = useState('brand')

  useEffect(() => {
    const saved = localStorage.getItem('last_generated_business')
    if (saved) setData(JSON.parse(saved))
  }, [])

  if (!data) return <div className="p-12 text-center">Loading preview...</div>

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-xl">
             <Rocket className="w-8 h-8 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold">{data.names[0]}</h1>
              <span className="px-2 py-0.5 rounded bg-yellow-500/10 text-yellow-500 text-[10px] font-bold uppercase tracking-widest">Draft</span>
            </div>
            <p className="text-muted">{data.taglines[0]}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" className="gap-2">
            <Download className="w-4 h-4" /> Export PDF
          </Button>
          <Button className="gap-2 px-8">
            Go Live <ExternalLink className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/5 mb-8 overflow-x-auto">
        {[
          { id: 'brand', label: 'Brand Identity', icon: Palette },
          { id: 'website', label: 'Website Builder', icon: Layout },
          { id: 'marketing', label: 'Marketing Plan', icon: Megaphone },
          { id: 'plan', label: 'Business Plan', icon: FileText },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors whitespace-nowrap ${
              activeTab === tab.id ? "border-primary text-primary bg-primary/5" : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          {activeTab === 'brand' && (
            <div className="space-y-8 animate-in fade-in duration-500">
               <div className="glass p-8">
                 <h3 className="text-lg font-bold mb-6">Brand Mission & Vision</h3>
                 <div className="space-y-6">
                   <div>
                     <div className="text-xs font-bold text-primary uppercase mb-2">Mission</div>
                     <p className="text-lg leading-relaxed">{data.mission}</p>
                   </div>
                   <div>
                     <div className="text-xs font-bold text-primary uppercase mb-2">Vision</div>
                     <p className="text-lg text-muted">{data.vision}</p>
                   </div>
                 </div>
               </div>

               <div className="glass p-8">
                 <h3 className="text-lg font-bold mb-6">Suggested Names</h3>
                 <div className="grid grid-cols-2 gap-4">
                   {data.names.slice(0, 6).map((name: string) => (
                     <div key={name} className="p-4 rounded-xl border border-white/5 bg-white/5 flex items-center justify-between group">
                       <span className="font-medium">{name}</span>
                       <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">Select</Button>
                     </div>
                   ))}
                 </div>
               </div>
            </div>
          )}

          {activeTab === 'website' && (
             <div className="space-y-8 animate-in fade-in duration-500">
                <div className="glass overflow-hidden">
                  <div className="border-b border-white/5 p-4 flex items-center justify-between bg-white/5">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/50" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                      <div className="w-3 h-3 rounded-full bg-green-500/50" />
                    </div>
                    <div className="text-xs text-muted font-mono">{data.names[0].toLowerCase()}.launchly.ai</div>
                    <div className="w-20" />
                  </div>
                  <div className="bg-white p-12 text-black min-h-[600px]">
                    <header className="flex justify-between items-center mb-20">
                      <div className="font-bold text-xl">{data.names[0]}</div>
                      <div className="flex gap-6 text-sm font-medium">
                         <span>Features</span>
                         <span>About</span>
                         <span>Contact</span>
                      </div>
                    </header>
                    <div className="max-w-2xl">
                       <h1 className="text-5xl font-bold mb-6 leading-tight">{data.website_copy.hero.title}</h1>
                       <p className="text-xl text-gray-600 mb-10">{data.website_copy.hero.subtitle}</p>
                       <button className="bg-black text-white px-8 py-4 rounded-full font-bold">{data.website_copy.hero.cta}</button>
                    </div>
                  </div>
                </div>
                <div className="flex justify-center gap-4">
                   <Button variant="secondary" className="gap-2"><Edit2 className="w-4 h-4" /> Edit Sections</Button>
                   <Button variant="secondary" className="gap-2"><Palette className="w-4 h-4" /> Change Theme</Button>
                </div>
             </div>
          )}

          {activeTab === 'marketing' && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <div className="glass p-8">
                 <h3 className="text-lg font-bold mb-6">Launch Strategy</h3>
                 <p className="text-muted leading-relaxed mb-8">{data.marketing_plan.strategy}</p>
                 <div className="space-y-4">
                   {data.marketing_plan.launch_checklist.map((item: string, i: number) => (
                     <div key={i} className="flex items-center gap-3 p-4 rounded-lg bg-white/5 border border-white/5">
                       <div className="w-5 h-5 rounded border border-primary flex items-center justify-center">
                         {i === 0 && <Check className="w-3 h-3 text-primary" />}
                       </div>
                       <span className={i === 0 ? "text-muted line-through" : ""}>{item}</span>
                     </div>
                   ))}
                 </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar info */}
        <div className="space-y-6">
           <div className="glass p-6">
             <h4 className="text-sm font-bold uppercase tracking-widest text-muted mb-4">Brand Palette</h4>
             <div className="grid grid-cols-2 gap-3">
               {Object.entries(data.color_palette).map(([key, val]: any) => (
                 <div key={key} className="space-y-1.5">
                   <div className="h-12 rounded-lg border border-white/10 shadow-inner" style={{ backgroundColor: val }} />
                   <div className="text-[10px] font-medium text-muted uppercase text-center">{key}</div>
                 </div>
               ))}
             </div>
           </div>

           <div className="glass p-6">
             <h4 className="text-sm font-bold uppercase tracking-widest text-muted mb-4">Suggested Pricing</h4>
             <div className="space-y-4">
               {data.pricing.suggested.map((plan: any, i: number) => (
                 <div key={i} className="p-4 rounded-xl border border-primary/20 bg-primary/5">
                   <div className="font-bold">{plan.plan}</div>
                   <div className="text-2xl font-bold text-primary mb-3">{plan.price}</div>
                   <ul className="space-y-1.5">
                     {plan.features.slice(0, 3).map((f: string, j: number) => (
                       <li key={j} className="text-xs text-muted flex items-center gap-2">
                         <Check className="w-3 h-3 text-primary" /> {f}
                       </li>
                     ))}
                   </ul>
                 </div>
               ))}
             </div>
           </div>
        </div>
      </div>
    </div>
  )
}
