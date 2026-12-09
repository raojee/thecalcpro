import { Link, useRouterState } from '@tanstack/react-router'

// Simple SVG Icons
const HomeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
)

const CalcIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <line x1="8" y1="6" x2="16" y2="6" />
    <circle cx="9" cy="11" r="0.5" fill="currentColor" /><circle cx="15" cy="11" r="0.5" fill="currentColor" />
    <circle cx="9" cy="15" r="0.5" fill="currentColor" /><circle cx="15" cy="15" r="0.5" fill="currentColor" />
  </svg>
)

const ChartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
)

const GridIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
)

const TriIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 22 22 22" />
  </svg>
)

const BarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
  </svg>
)

const SwapIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="17 1 21 5 17 9" /><path d="M3 11V9a4 4 0 0 1 4-4h14" />
    <polyline points="7 23 3 19 7 15" /><path d="M21 13v2a4 4 0 0 1-4 4H3" />
  </svg>
)

const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" />
    <line x1="12" y1="2" x2="12" y2="4" /><line x1="12" y1="20" x2="12" y2="22" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="2" y1="12" x2="4" y2="12" /><line x1="20" y1="12" x2="22" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
)

const ZapIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
)

const LayersIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
)

const DollarIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
)

const HeartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
)

const ShieldIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
)

const BookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
)

const NAV_GROUPS = [
  {
    title: 'General',
    items: [
      { to: '/', label: 'Home', icon: HomeIcon },
      { to: '/calculator', label: 'Basic Calculator', icon: CalcIcon },
      { to: '/scientific', label: 'Scientific', icon: CalcIcon },
    ]
  },
  {
    title: 'Advanced Math',
    items: [
      { to: '/algebra', label: 'Algebra Solver', icon: ChartIcon },
      { to: '/trigonometry', label: 'Trigonometry', icon: TriIcon },
      { to: '/calculus', label: 'Calculus', icon: ChartIcon },
      { to: '/equations', label: 'Equations', icon: ChartIcon },
    ]
  },
  {
    title: 'Data & Visual',
    items: [
      { to: '/grapher', label: 'Graph Plotter', icon: ChartIcon },
      { to: '/statistics', label: 'Statistics', icon: BarIcon },
      { to: '/matrix', label: 'Matrix Calc', icon: GridIcon },
      { to: '/probability', label: 'Probability (nCr/nPr)', icon: BarIcon },
    ]
  },
  {
    title: 'Practical',
    items: [
      { to: '/geometry', label: 'Geometry', icon: TriIcon },
      { to: '/percentage', label: 'Percentage', icon: CalcIcon },
      { to: '/converter', label: 'Converter', icon: SwapIcon },
      { to: '/solvers/concrete-slab-calculator', label: 'Concrete Slab', icon: LayersIcon },
    ]
  },
  {
    title: 'Energy & Engineering',
    items: [
      { to: '/solvers/solar-panel-calculator',   label: 'Solar Panel Sizing',  icon: SunIcon },
      { to: '/solvers/electric-load-calculator', label: 'Electric Load (NEC)', icon: ZapIcon },
    ]
  },
  {
    title: 'Finance',
    items: [
      { to: '/solvers/cash-on-cash-calculator', label: 'Cash-on-Cash Return', icon: DollarIcon },
      { to: '/solvers/fire-calculator', label: 'FIRE & Compound', icon: DollarIcon },
    ]
  },
  {
    title: 'Health & Fitness',
    items: [
      { to: '/solvers/tdee-calculator', label: 'TDEE Calculator', icon: HeartIcon },
      { to: '/solvers/sleep-calculator', label: 'Sleep Time', icon: HeartIcon },
    ]
  },
  {
    title: 'Gaming & Tabletop',
    items: [
      { to: '/solvers/dnd-5e-hp-calculator', label: 'D&D 5e HP', icon: ShieldIcon },
    ]
  },
  {
    title: 'Resources',
    items: [
      { to: '/blog', label: 'Blog & Guides', icon: BookIcon },
    ]
  },
]

interface SidebarProps {
  open: boolean
  onClose: () => void
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const { pathname } = useRouterState({ select: s => s.location })

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        id="sidebar"
        className={`sidebar-panel ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="sidebar-logo">
          <Link to="/" onClick={onClose} className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center overflow-hidden transition-transform group-hover:scale-105 bg-amber/10">
              <picture>
                <source srcSet="/logo-icon.webp" type="image/webp" />
                <img 
                  src="/logo.png" 
                  alt="TheCalcPro Logo" 
                  width="32" 
                  height="32"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }}
                />
              </picture>
              <span className="hidden font-black text-[10px] text-amber">CP</span>
            </div>
            <span className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
              TheCalc<span className="text-amber">Pro</span>
            </span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 sidebar-scroll">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="mb-6">
              <div className="px-3 pb-2.5 text-[9px] font-black uppercase tracking-[0.2em]" style={{ color: 'var(--text-faint)' }}>
                {group.title}
              </div>
              <div className="space-y-0.5">
                {group.items.map(({ to, label, icon: Icon }) => {
                  const isActive = pathname === to || (to !== '/' && pathname.startsWith(to))
                  return (
                    <Link
                      key={to}
                      to={to}
                      onClick={onClose}
                      className={`sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
                    >
                      <span className={`sidebar-link-icon ${isActive ? 'sidebar-link-icon-active' : ''}`}>
                        <Icon />
                      </span>
                      <span className="text-[13px] font-medium">{label}</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Chrome Extension & Brand */}
        <div className="px-4 py-3.5 border-t space-y-2.5" style={{ borderColor: 'var(--border)' }}>
          <a
            href="https://chromewebstore.google.com/detail/thecalcpro-%E2%80%94-scientific-c/lalcepeafpnlelofnailmgihkpjpgljb"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl border transition-all hover:border-amber/40 no-underline"
            style={{ background: 'var(--bg-surface-2)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
          >
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
              <circle cx="24" cy="24" r="20" fill="#4285F4" />
              <path d="M24 4a20 20 0 0 1 17.32 10H24a10 10 0 0 0-8.66 5L8.02 9.4A19.94 19.94 0 0 1 24 4z" fill="#EA4335" />
              <path d="M8.02 9.4 15.34 22A10 10 0 0 0 24 34l-7.32 9.6A20 20 0 0 1 8.02 9.4z" fill="#34A853" />
              <path d="M41.32 14A20 20 0 0 1 16.68 43.6L24 34a10 10 0 0 0 8.66-15H24v-5h17.32z" fill="#FBBC05" />
              <circle cx="24" cy="24" r="8" fill="#ffffff" />
              <circle cx="24" cy="24" r="6" fill="#4285F4" />
            </svg>
            <div className="min-w-0">
              <div className="text-[11px] font-bold leading-tight">Add to Chrome</div>
              <div className="text-[9px]" style={{ color: 'var(--text-muted)' }}>Free Offline Extension ↗</div>
            </div>
          </a>
          <p className="text-[9px] font-mono tracking-wide px-1" style={{ color: 'var(--text-muted)' }}>
            TheCalcPro · Free Math Platform
          </p>
        </div>
      </aside>
    </>
  )
}
