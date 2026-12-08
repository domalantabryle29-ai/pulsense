import type { ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Activity, Bell, Cpu, FileText, LogOut, Users } from 'lucide-react'

const navItems = [
  { to: '/dashboard', label: 'Live monitoring', icon: Activity, ready: true },
  { to: '/patients', label: 'Patients', icon: Users, ready: false },
  { to: '/alerts', label: 'Alerts', icon: Bell, ready: false },
  { to: '/reports', label: 'History & reports', icon: FileText, ready: false },
  { to: '/devices', label: 'Devices', icon: Cpu, ready: false },
]

const focusOnDark = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

export default function AppLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate()

  return (
    <div className="font-landing flex min-h-screen bg-cream text-ink">
      {/* Sidebar (hidden on small screens) */}
      <aside className="hidden w-64 shrink-0 flex-col bg-ink p-4 md:sticky md:top-0 md:flex md:h-screen md:self-start">
        <div className="rounded-xl bg-white p-3">
          <img src="/bridges-logo.png" alt="Bridges of Hope Bulacan logo" className="h-16 w-full object-contain" />
        </div>
        <div className="mt-5 px-1">
          <div className="text-xl font-extrabold text-white">
            Pul<span className="text-brand">Sense</span>
          </div>
          <div className="text-xs text-stone-300">Vital signs and stress monitoring</div>
        </div>

        <nav aria-label="Main" className="mt-6 flex flex-1 flex-col gap-1">
          {navItems.map(({ to, label, icon: Icon, ready }) =>
            ready ? (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold ${focusOnDark} ${
                    isActive ? 'bg-brand-dark text-white' : 'text-stone-200 hover:bg-white/10'
                  }`
                }
              >
                <Icon size={18} aria-hidden="true" /> {label}
              </NavLink>
            ) : (
              <span
                key={to}
                className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-stone-400"
              >
                <Icon size={18} aria-hidden="true" /> {label}
                <span className="ml-auto rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-stone-300">Soon</span>
              </span>
            ),
          )}
        </nav>

        <div className="border-t border-white/10 pt-4">
          <div className="text-xs text-stone-300">Signed in as</div>
          <div className="text-sm font-bold text-white">[Nurse name]</div>
          <button
            onClick={() => navigate('/login')}
            className={`mt-3 flex min-h-11 items-center gap-2 rounded-lg px-1 text-sm text-stone-200 hover:text-white ${focusOnDark}`}
          >
            <LogOut size={16} aria-hidden="true" /> Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar (small screens only) */}
        <header className="flex items-center justify-between bg-ink px-4 py-3 md:hidden">
          <div className="text-lg font-extrabold text-white">
            Pul<span className="text-brand">Sense</span>
          </div>
          <button
            onClick={() => navigate('/login')}
            className={`flex min-h-11 items-center gap-1 text-sm text-stone-200 ${focusOnDark}`}
          >
            <LogOut size={16} aria-hidden="true" /> Sign out
          </button>
        </header>
        <main className="flex-1 p-4 md:p-6 xl:p-8">{children}</main>
      </div>
    </div>
  )
}
