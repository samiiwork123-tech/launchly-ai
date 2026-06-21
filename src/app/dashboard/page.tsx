import { Button } from "@/components/ui/Button"
import { Sparkles, ArrowUpRight, Plus, Briefcase, MousePointer2, TrendingUp } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome back, John</h1>
          <p className="text-muted">Here's what's happening with your businesses.</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" /> New Business
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatCard 
          icon={<Briefcase className="w-5 h-5 text-primary" />}
          label="Active Businesses"
          value="3"
          trend="+1 this month"
        />
        <StatCard 
          icon={<MousePointer2 className="w-5 h-5 text-primary" />}
          label="Total Website Visits"
          value="1,284"
          trend="+12.5%"
        />
        <StatCard 
          icon={<TrendingUp className="w-5 h-5 text-primary" />}
          label="Projected Revenue"
          value="$12,400"
          trend="+8% from plan"
        />
      </div>

      <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-primary" /> Recent Businesses
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BusinessCard 
          name="Lumina Studio"
          type="Creative Agency"
          status="Published"
          launchDate="Oct 12, 2023"
        />
        <BusinessCard 
          name="EcoBite"
          type="Sustainable Food Tech"
          status="Draft"
          launchDate="In Progress"
        />
      </div>
    </div>
  )
}

function StatCard({ icon, label, value, trend }: { icon: React.ReactNode, label: string, value: string, trend: string }) {
  return (
    <div className="glass p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
          {icon}
        </div>
        <span className="text-xs font-medium text-primary px-2 py-1 bg-primary/5 rounded-full">{trend}</span>
      </div>
      <div className="text-sm text-muted mb-1">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  )
}

function BusinessCard({ name, type, status, launchDate }: { name: string, type: string, status: string, launchDate: string }) {
  return (
    <div className="glass p-6 hover:border-primary/30 transition-all group cursor-pointer">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{name}</h3>
          <p className="text-sm text-muted">{type}</p>
        </div>
        <div className={clsx(
          "text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded",
          status === "Published" ? "bg-green-500/10 text-green-500" : "bg-yellow-500/10 text-yellow-500"
        )}>
          {status}
        </div>
      </div>
      <div className="flex items-center justify-between mt-auto">
        <div className="text-xs text-muted">Launched: <span className="text-foreground">{launchDate}</span></div>
        <Button variant="ghost" size="sm" className="gap-1 px-0 hover:bg-transparent hover:text-primary transition-colors">
          Manage <ArrowUpRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}

// Dummy clsx since I didn't import it in the cards
function clsx(...args: any[]) {
  return args.filter(Boolean).join(' ')
}
