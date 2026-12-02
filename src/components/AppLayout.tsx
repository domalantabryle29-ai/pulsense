import type { ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Activity, Users, Bell, FileText, Cpu, LogOut } from 'lucide-react'

const navItems = [
  { to: '/dashboard', label: 'Live monitoring', icon: Activity, ready: true },
  { to: '/patients', label: 'Patients', icon: Users, ready: false },
  { to: '/alerts', label: 'Alerts', icon: Bell, ready: false },
  { to: '/reports', label: 'History & reports', icon: FileText, ready: false },
  { to: '/devices', label: 'Devices', icon: Cpu, ready: false },
]

export default function AppLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      {/* Sidebar (hidden on small screens) */}
      <aside className="hidden w-64 shrink-0 flex-col bg-ink p-4 md:flex">
        <div className="rounded-xl bg-white p-3">
          <img src="/bridges-logo.png" alt="Bridges of Hope Bulacan logo" className="h-16 w-full object-contain" />
        </div>
        <div className="mt-5 px-1">
          <div className="text-xl font-bold text-white">
            Pul<span className="text-brand">Sense</span>
          </div>
          <div className="text-xs text-slate-300">Vital signs and stress monitoring</div>
        </div>

        <nav aria-label="Main" className="mt-6 flex flex-1 flex-col gap-1">
          {navItems.map(({ to, label, icon: Icon, ready }) =>
            ready ? (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-brand-dark text-white' : 'text-slate-200 hover:bg-white/10'
                  }`
                }
              >
                <Icon size={18} /> {label}
              </NavLink>
            ) : (
              <span
                key={to}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-400"
              >
                <Icon size={18} /> {label}
                <span className="ml-auto rounded bg-white/10 px-1.5 py-0.5 text-[10px]">Soon</span>
              </span>
            ),
          )}
        </nav>

        <div className="border-t border-white/10 pt-4">
          <div className="text-xs text-slate-300">Signed in as</div>
          <div className="text-sm font-semibold text-white">[Nurse name]</div>
          <button
            onClick={() => navigate('/login')}
            className="mt-3 flex items-center gap-2 text-sm text-slate-200 hover:text-white"
          >
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar (small screens only) */}
        <header className="flex items-center justify-between bg-ink px-4 py-3 md:hidden">
          <div className="text-lg font-bold text-white">
            Pul<span className="text-brand">Sense</span>
          </div>
          <button onClick={() => navigate('/login')} className="flex items-center gap-1 text-sm text-slate-200">
            <LogOut size={16} /> Sign out
          </button>
        </header>
        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  )
}