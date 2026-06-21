"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  LayoutDashboard, 
  Briefcase, 
  Sparkles, 
  Globe, 
  Palette, 
  Megaphone, 
  FileText, 
  LineChart, 
  Settings,
  Rocket
} from "lucide-react"
import { clsx } from "clsx"

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Briefcase, label: "My Businesses", href: "/dashboard/businesses" },
  { icon: Sparkles, label: "AI Generator", href: "/dashboard/generator" },
  { icon: Globe, label: "Website Builder", href: "/dashboard/website" },
  { icon: Palette, label: "Logo Generator", href: "/dashboard/logo" },
  { icon: Megaphone, label: "Marketing", href: "/dashboard/marketing" },
  { icon: FileText, label: "Documents", href: "/dashboard/documents" },
  { icon: LineChart, label: "Finances", href: "/dashboard/finances" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r border-white/5 h-screen bg-background flex flex-col fixed left-0 top-0 z-40">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tighter">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Rocket className="w-5 h-5 text-white" />
          </div>
          <span>Launchly<span className="text-primary">AI</span></span>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 px-3 py-2 rounded-md transition-all group",
                isActive 
                  ? "bg-primary/10 text-primary font-medium" 
                  : "text-muted hover:text-foreground hover:bg-white/5"
              )}
            >
              <item.icon className={clsx(
                "w-5 h-5",
                isActive ? "text-primary" : "text-muted group-hover:text-foreground"
              )} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="bg-white/5 rounded-xl p-4 border border-white/5">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider mb-2">
            <Sparkles className="w-3 h-3" />
            Pro Plan
          </div>
          <p className="text-xs text-muted mb-3">Get unlimited business generations & exports.</p>
          <button className="w-full bg-primary py-2 rounded-md text-xs font-bold hover:opacity-90 transition-opacity">
            Upgrade Now
          </button>
        </div>
      </div>
    </aside>
  )
}
