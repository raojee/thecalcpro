import { useState, useMemo, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sigma, AlertCircle } from 'lucide-react'
import MathRenderer from './ui/MathRenderer'
import GlassCard from './ui/GlassCard'
import ResultActions from './ui/ResultActions'

export type Shape =
  | 'circle'
  | 'square'
  | 'rectangle'
  | 'triangle'
  | 'trapezoid'
  | 'sector'
  | 'sphere'
  | 'cylinder'
  | 'cone'
  | 'pyramid'
  | 'prism'
  | 'triprism'

export default function GeometrySolver({ initialShape = 'circle' }: { initialShape?: Shape } = {}) {
  const [shape, setShape] = useState<Shape>(initialShape)
  const [params, setParams] = useState<Record<string, number>>({
    r: 5,
    l: 6,
    w: 6,
    h: 8,
    a: 10,
    b: 6,
    c: 10,
    theta: 60,
  })

  useEffect(() => {
    setShape(initialShape)
  }, [initialShape])

  const updateParam = useCallback((key: string, val: string) => {
    const num = parseFloat(val)
    const validated = isNaN(num) || num <= 0 ? 0.1 : num
    setParams(prev => ({ ...prev, [key]: validated }))
  }, [])

  const result = useMemo(() => {
    try {
      switch (shape) {
        case 'circle':
          return {
            area: Math.PI * params.r ** 2,
            perimeter: 2 * Math.PI * params.r,
            formulas: { area: 'A = \\pi r^2', perimeter: 'C = 2\\pi r' },
          }
        case 'square':
          return {
            area: params.a ** 2,
            perimeter: 4 * params.a,
            formulas: { area: 'A = a^2', perimeter: 'P = 4a' },
          }
        case 'rectangle':
          return {
            area: params.w * params.h,
            perimeter: 2 * (params.w + params.h),
            formulas: { area: 'A = w \\cdot h', perimeter: 'P = 2(w + h)' },
          }
        case 'triangle': {
          const { a, b, c } = params
          if (a + b <= c || a + c <= b || b + c <= a) {
            return { error: 'Invalid triangle sides (a + b must exceed c)', formulas: { area: 'A = ?', perimeter: 'P = ?' } }
          }
          const s = (a + b + c) / 2
          const area = Math.sqrt(s * (s - a) * (s - b) * (s - c))
          return {
            area,
            perimeter: a + b + c,
            formulas: { area: 'A = \\sqrt{s(s-a)(s-b)(s-c)}', perimeter: 'P = a + b + c' },
          }
        }
        case 'trapezoid': {
          const leg = Math.sqrt(params.h ** 2 + ((params.a - params.b) / 2) ** 2)
          return {
            area: 0.5 * (params.a + params.b) * params.h,
            perimeter: params.a + params.b + 2 * leg,
            formulas: { area: 'A = \\frac{1}{2}(a + b)h', perimeter: 'P = a + b + 2c' },
          }
        }
        case 'sector': {
          const frac = Math.min(params.theta, 360) / 360
          return {
            area: frac * Math.PI * params.r ** 2,
            perimeter: frac * 2 * Math.PI * params.r,
            formulas: { area: 'A = \\frac{\\theta}{360^\\circ}\\pi r^2', perimeter: 'L = \\frac{\\theta}{360^\\circ}2\\pi r' },
          }
        }
        case 'sphere':
          return {
            volume: (4 / 3) * Math.PI * params.r ** 3,
            area: 4 * Math.PI * params.r ** 2,
            formulas: { volume: 'V = \\frac{4}{3}\\pi r^3', area: 'SA = 4\\pi r^2' },
          }
        case 'cylinder':
          return {
            volume: Math.PI * params.r ** 2 * params.h,
            area: 2 * Math.PI * params.r * (params.r + params.h),
            formulas: { volume: 'V = \\pi r^2 h', area: 'SA = 2\\pi r(r + h)' },
          }
        case 'cone': {
          const slant = Math.sqrt(params.r ** 2 + params.h ** 2)
          return {
            volume: (1 / 3) * Math.PI * params.r ** 2 * params.h,
            area: Math.PI * params.r * (params.r + slant),
            formulas: { volume: 'V = \\frac{1}{3}\\pi r^2 h', area: 'SA = \\pi r(r + l)' },
          }
        }
        case 'pyramid': {
          const baseArea = params.l * params.w
          const slantL = Math.sqrt(params.h ** 2 + (params.w / 2) ** 2)
          const slantW = Math.sqrt(params.h ** 2 + (params.l / 2) ** 2)
          return {
            volume: (1 / 3) * baseArea * params.h,
            area: baseArea + params.l * slantL + params.w * slantW,
            formulas: { volume: 'V = \\frac{1}{3} B h', area: 'SA = B + \\frac{1}{2} P l' },
          }
        }
        case 'prism': {
          const { l, w, h } = params
          return {
            volume: l * w * h,
            area: 2 * (l * w + l * h + w * h),
            formulas: { volume: 'V = l \\cdot w \\cdot h', area: 'SA = 2(lw + lh + wh)' },
          }
        }
        case 'triprism': {
          const leg = Math.sqrt((params.b / 2) ** 2 + params.h ** 2)
          return {
            volume: 0.5 * params.b * params.h * params.l,
            area: params.b * params.h + (params.b + 2 * leg) * params.l,
            formulas: { volume: 'V = \\frac{1}{2} b h L', area: 'SA = bh + (s_1+s_2+s_3)L' },
          }
        }
      }
    } catch {
      return { error: 'Calculation error' }
    }
  }, [shape, params])

  const shapes: { id: Shape; label: string }[] = [
    { id: 'pyramid', label: 'Pyramid' },
    { id: 'cylinder', label: 'Cylinder' },
    { id: 'sphere', label: 'Sphere' },
    { id: 'cone', label: 'Cone' },
    { id: 'prism', label: 'Rect. Prism' },
    { id: 'triprism', label: 'Tri. Prism' },
    { id: 'circle', label: 'Circle' },
    { id: 'triangle', label: 'Triangle' },
    { id: 'trapezoid', label: 'Trapezoid' },
    { id: 'sector', label: 'Sector' },
    { id: 'rectangle', label: 'Rectangle' },
    { id: 'square', label: 'Square' },
  ]

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in px-4">
      {/* Shape Selector */}
      <div className="flex flex-wrap gap-2 justify-center bg-black/20 p-2.5 rounded-[2rem] backdrop-blur-xl border border-white/5 shadow-2xl">
        {shapes.map(s => (
          <button
            key={s.id}
            onClick={() => setShape(s.id)}
            className={`px-4 py-2 rounded-2xl text-[11px] font-extrabold uppercase tracking-[0.12em] transition-all ${
              shape === s.id
                ? 'bg-amber text-black shadow-lg shadow-amber/20'
                : 'text-muted hover:text-secondary hover:bg-white/5'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Visualizer Column */}
        <div className="space-y-6">
          <GlassCard className="aspect-square sm:h-[420px] flex items-center justify-center relative overflow-hidden group border-white/5">
            <div className="absolute inset-0 bg-gradient-to-br from-amber/10 via-transparent to-transparent opacity-40" />

            <AnimatePresence mode="wait">
              <motion.div
                key={shape}
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.85, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 130 }}
                className="w-full h-full flex items-center justify-center relative z-10 p-10"
              >
                <svg
                  viewBox="0 0 240 240"
                  className="w-full h-full max-w-[280px] drop-shadow-[0_30px_60px_rgba(255,157,46,0.25)]"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    <linearGradient id="amberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="var(--amber)" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="var(--amber)" stopOpacity="0.1" />
                    </linearGradient>
                    <radialGradient id="sphereGrad" cx="30%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="var(--amber)" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="var(--amber)" stopOpacity="0.1" />
                    </radialGradient>
                  </defs>

                  {shape === 'circle' && (
                    <g>
                      <circle cx="120" cy="120" r="80" stroke="var(--amber)" strokeWidth="3" fill="url(#amberGrad)" strokeDasharray="10 6" />
                      <line x1="120" y1="120" x2="200" y2="120" stroke="var(--amber)" strokeWidth="2" strokeDasharray="4 4" />
                      <circle cx="120" cy="120" r="4" fill="var(--amber)" />
                      <text x="160" y="110" fill="var(--amber)" fontSize="14" fontWeight="bold" className="font-mono italic">r</text>
                    </g>
                  )}

                  {shape === 'square' && (
                    <g>
                      <rect x="40" y="40" width="160" height="160" stroke="var(--amber)" strokeWidth="3" fill="url(#amberGrad)" strokeDasharray="10 6" />
                      <text x="120" y="220" fill="var(--amber)" fontSize="14" fontWeight="bold" textAnchor="middle" className="font-mono italic">a</text>
                    </g>
                  )}

                  {shape === 'rectangle' && (
                    <g>
                      <rect x="25" y="60" width="190" height="120" stroke="var(--amber)" strokeWidth="3" fill="url(#amberGrad)" strokeDasharray="10 6" />
                      <text x="120" y="205" fill="var(--amber)" fontSize="14" fontWeight="bold" textAnchor="middle" className="font-mono italic">w</text>
                      <text x="228" y="125" fill="var(--amber)" fontSize="14" fontWeight="bold" className="font-mono italic">h</text>
                    </g>
                  )}

                  {shape === 'triangle' && (
                    <g>
                      <path d="M120 40 L210 185 L30 185 Z" stroke="var(--amber)" strokeWidth="3" fill="url(#amberGrad)" strokeDasharray="10 6" />
                      <text x="68" y="112" fill="var(--amber)" fontSize="14" fontWeight="bold" className="font-mono italic">a</text>
                      <text x="172" y="112" fill="var(--amber)" fontSize="14" fontWeight="bold" className="font-mono italic">b</text>
                      <text x="120" y="208" fill="var(--amber)" fontSize="14" fontWeight="bold" textAnchor="middle" className="font-mono italic">c</text>
                    </g>
                  )}

                  {shape === 'trapezoid' && (
                    <g>
                      <polygon points="70,60 170,60 210,180 30,180" stroke="var(--amber)" strokeWidth="3" fill="url(#amberGrad)" />
                      <line x1="120" y1="60" x2="120" y2="180" stroke="var(--amber)" strokeWidth="2" strokeDasharray="4 4" />
                      <text x="120" y="48" fill="var(--amber)" fontSize="13" fontWeight="bold" textAnchor="middle" className="font-mono italic">b</text>
                      <text x="120" y="202" fill="var(--amber)" fontSize="13" fontWeight="bold" textAnchor="middle" className="font-mono italic">a</text>
                      <text x="132" y="125" fill="var(--amber)" fontSize="13" fontWeight="bold" className="font-mono italic">h</text>
                    </g>
                  )}

                  {shape === 'sector' && (
                    <g>
                      <path d="M120 140 L205 140 A 85 85 0 0 0 162 66 Z" stroke="var(--amber)" strokeWidth="3" fill="url(#amberGrad)" />
                      <text x="162" y="158" fill="var(--amber)" fontSize="13" fontWeight="bold" className="font-mono italic">r</text>
                      <text x="145" y="125" fill="var(--amber)" fontSize="13" fontWeight="bold" className="font-mono italic">θ</text>
                    </g>
                  )}

                  {shape === 'sphere' && (
                    <g>
                      <circle cx="120" cy="120" r="80" stroke="var(--amber)" strokeWidth="3" fill="url(#sphereGrad)" />
                      <ellipse cx="120" cy="120" rx="80" ry="25" stroke="var(--amber)" strokeWidth="1" opacity="0.4" strokeDasharray="6 4" />
                      <line x1="120" y1="120" x2="200" y2="120" stroke="var(--amber)" strokeWidth="2" strokeDasharray="4 4" />
                      <text x="160" y="110" fill="var(--amber)" fontSize="14" fontWeight="bold" className="font-mono italic">r</text>
                    </g>
                  )}

                  {shape === 'cylinder' && (
                    <g>
                      <ellipse cx="120" cy="60" rx="70" ry="20" stroke="var(--amber)" strokeWidth="3" fill="url(#amberGrad)" />
                      <line x1="50" y1="60" x2="50" y2="180" stroke="var(--amber)" strokeWidth="3" />
                      <line x1="190" y1="60" x2="190" y2="180" stroke="var(--amber)" strokeWidth="3" />
                      <path d="M50 180 A 70 20 0 0 0 190 180" stroke="var(--amber)" strokeWidth="3" fill="none" />
                      <path d="M50 180 A 70 20 0 0 1 190 180" stroke="var(--amber)" strokeWidth="1.5" strokeDasharray="6 4" fill="none" opacity="0.3" />
                      <text x="206" y="125" fill="var(--amber)" fontSize="14" fontWeight="bold" className="font-mono italic">h</text>
                      <line x1="120" y1="60" x2="190" y2="60" stroke="var(--amber)" strokeWidth="1.5" strokeDasharray="4 2" />
                      <text x="155" y="50" fill="var(--amber)" fontSize="12" fontWeight="bold" className="font-mono italic">r</text>
                    </g>
                  )}

                  {shape === 'cone' && (
                    <g>
                      <polygon points="120,40 50,175 190,175" fill="url(#amberGrad)" />
                      <line x1="120" y1="40" x2="50" y2="175" stroke="var(--amber)" strokeWidth="3" />
                      <line x1="120" y1="40" x2="190" y2="175" stroke="var(--amber)" strokeWidth="3" />
                      <ellipse cx="120" cy="175" rx="70" ry="20" stroke="var(--amber)" strokeWidth="2.5" fill="none" />
                      <line x1="120" y1="40" x2="120" y2="175" stroke="var(--amber)" strokeWidth="1.8" strokeDasharray="4 4" />
                      <line x1="120" y1="175" x2="190" y2="175" stroke="var(--amber)" strokeWidth="1.8" strokeDasharray="3 3" />
                      <text x="106" y="118" fill="var(--amber)" fontSize="13" fontWeight="bold" className="font-mono italic">h</text>
                      <text x="155" y="168" fill="var(--amber)" fontSize="13" fontWeight="bold" className="font-mono italic">r</text>
                    </g>
                  )}

                  {shape === 'pyramid' && (
                    <g>
                      <polygon points="120,35 45,175 145,195" fill="url(#amberGrad)" stroke="var(--amber)" strokeWidth="2.5" />
                      <polygon points="120,35 145,195 205,155" fill="url(#amberGrad)" stroke="var(--amber)" strokeWidth="2.5" />
                      <line x1="45" y1="175" x2="105" y2="135" stroke="var(--amber)" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.5" />
                      <line x1="105" y1="135" x2="205" y2="155" stroke="var(--amber)" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.5" />
                      <line x1="120" y1="35" x2="125" y2="165" stroke="var(--amber)" strokeWidth="2" strokeDasharray="4 4" />
                      <circle cx="125" cy="165" r="3.5" fill="var(--amber)" />
                      <text x="132" y="115" fill="var(--amber)" fontSize="14" fontWeight="bold" className="font-mono italic">h</text>
                      <text x="88" y="205" fill="var(--amber)" fontSize="13" fontWeight="bold" className="font-mono italic">l</text>
                      <text x="185" y="190" fill="var(--amber)" fontSize="13" fontWeight="bold" className="font-mono italic">w</text>
                    </g>
                  )}

                  {shape === 'prism' && (
                    <g>
                      <polygon points="45,85 155,85 155,190 45,190" fill="url(#amberGrad)" stroke="var(--amber)" strokeWidth="2.5" />
                      <polygon points="45,85 85,50 195,50 155,85" fill="url(#amberGrad)" stroke="var(--amber)" strokeWidth="2.5" />
                      <polygon points="155,85 195,50 195,155 155,190" fill="url(#amberGrad)" stroke="var(--amber)" strokeWidth="2.5" />
                      <text x="100" y="210" fill="var(--amber)" fontSize="13" fontWeight="bold" textAnchor="middle" className="font-mono italic">l</text>
                      <text x="185" y="185" fill="var(--amber)" fontSize="13" fontWeight="bold" className="font-mono italic">w</text>
                      <text x="30" y="142" fill="var(--amber)" fontSize="13" fontWeight="bold" className="font-mono italic">h</text>
                    </g>
                  )}

                  {shape === 'triprism' && (
                    <g>
                      <polygon points="45,185 100,75 155,185" fill="url(#amberGrad)" stroke="var(--amber)" strokeWidth="2.5" />
                      <polygon points="100,75 150,45 205,155 155,185" fill="url(#amberGrad)" stroke="var(--amber)" strokeWidth="2.5" />
                      <line x1="100" y1="75" x2="100" y2="185" stroke="var(--amber)" strokeWidth="1.8" strokeDasharray="4 4" />
                      <text x="100" y="205" fill="var(--amber)" fontSize="13" fontWeight="bold" textAnchor="middle" className="font-mono italic">b</text>
                      <text x="108" y="140" fill="var(--amber)" fontSize="13" fontWeight="bold" className="font-mono italic">h</text>
                      <text x="190" y="182" fill="var(--amber)" fontSize="13" fontWeight="bold" className="font-mono italic">L</text>
                    </g>
                  )}
                </svg>
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-6 left-6 flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[0.2em] text-muted">
              <div className="w-2.5 h-2.5 rounded-full bg-amber shadow-[0_0_12px_var(--amber)] animate-pulse" />
              Live Vector System
            </div>
          </GlassCard>

          <GlassCard className="border-white/5">
            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.2em] mb-6 text-muted">Core Dimensions</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {(shape === 'circle' || shape === 'sphere' || shape === 'cylinder' || shape === 'cone' || shape === 'sector') && (
                <div className={shape === 'circle' || shape === 'sphere' ? 'col-span-full' : ''}>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2.5 ml-1 text-secondary">Radius (r)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={params.r}
                    onChange={e => updateParam('r', e.target.value)}
                    className="w-full px-5 py-3.5 rounded-2xl bg-display border-strong outline-none text-xl font-mono focus:ring-1 focus:ring-amber/40 transition-all shadow-inner"
                    style={{ background: 'var(--bg-display)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
                  />
                </div>
              )}

              {shape === 'sector' && (
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2.5 ml-1 text-secondary">Central Angle θ (deg)</label>
                  <input
                    type="number"
                    step="1"
                    value={params.theta}
                    onChange={e => updateParam('theta', e.target.value)}
                    className="w-full px-5 py-3.5 rounded-2xl bg-display border-strong outline-none text-xl font-mono focus:ring-1 focus:ring-amber/40 transition-all shadow-inner"
                    style={{ background: 'var(--bg-display)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
                  />
                </div>
              )}

              {(shape === 'pyramid' || shape === 'prism') && (
                <>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2.5 ml-1 text-secondary">Base Length (l)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={params.l}
                      onChange={e => updateParam('l', e.target.value)}
                      className="w-full px-5 py-3.5 rounded-2xl bg-display border-strong outline-none text-xl font-mono focus:ring-1 focus:ring-amber/40 transition-all shadow-inner"
                      style={{ background: 'var(--bg-display)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2.5 ml-1 text-secondary">Base Width (w)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={params.w}
                      onChange={e => updateParam('w', e.target.value)}
                      className="w-full px-5 py-3.5 rounded-2xl bg-display border-strong outline-none text-xl font-mono focus:ring-1 focus:ring-amber/40 transition-all shadow-inner"
                      style={{ background: 'var(--bg-display)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
                    />
                  </div>
                </>
              )}

              {shape === 'triprism' && (
                <>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2.5 ml-1 text-secondary">Triangle Base (b)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={params.b}
                      onChange={e => updateParam('b', e.target.value)}
                      className="w-full px-5 py-3.5 rounded-2xl bg-display border-strong outline-none text-xl font-mono focus:ring-1 focus:ring-amber/40 transition-all shadow-inner"
                      style={{ background: 'var(--bg-display)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2.5 ml-1 text-secondary">Prism Length (L)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={params.l}
                      onChange={e => updateParam('l', e.target.value)}
                      className="w-full px-5 py-3.5 rounded-2xl bg-display border-strong outline-none text-xl font-mono focus:ring-1 focus:ring-amber/40 transition-all shadow-inner"
                      style={{ background: 'var(--bg-display)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
                    />
                  </div>
                </>
              )}

              {(shape === 'square' || shape === 'triangle' || shape === 'trapezoid') && (
                <div className={shape === 'square' ? 'col-span-full' : ''}>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2.5 ml-1 text-secondary">
                    {shape === 'trapezoid' ? 'Base a' : 'Side (a)'}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={params.a}
                    onChange={e => updateParam('a', e.target.value)}
                    className="w-full px-5 py-3.5 rounded-2xl bg-display border-strong outline-none text-xl font-mono focus:ring-1 focus:ring-amber/40 transition-all shadow-inner"
                    style={{ background: 'var(--bg-display)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
                  />
                </div>
              )}

              {(shape === 'triangle' || shape === 'trapezoid') && (
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2.5 ml-1 text-secondary">
                    {shape === 'trapezoid' ? 'Base b' : 'Side (b)'}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={params.b}
                    onChange={e => updateParam('b', e.target.value)}
                    className="w-full px-5 py-3.5 rounded-2xl bg-display border-strong outline-none text-xl font-mono focus:ring-1 focus:ring-amber/40 transition-all shadow-inner"
                    style={{ background: 'var(--bg-display)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
                  />
                </div>
              )}

              {shape === 'triangle' && (
                <div className="col-span-full">
                  <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2.5 ml-1 text-secondary">Side (c)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={params.c}
                    onChange={e => updateParam('c', e.target.value)}
                    className="w-full px-5 py-3.5 rounded-2xl bg-display border-strong outline-none text-xl font-mono focus:ring-1 focus:ring-amber/40 transition-all shadow-inner"
                    style={{ background: 'var(--bg-display)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
                  />
                </div>
              )}

              {shape === 'rectangle' && (
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2.5 ml-1 text-secondary">Width (w)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={params.w}
                    onChange={e => updateParam('w', e.target.value)}
                    className="w-full px-5 py-3.5 rounded-2xl bg-display border-strong outline-none text-xl font-mono focus:ring-1 focus:ring-amber/40 transition-all shadow-inner"
                    style={{ background: 'var(--bg-display)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
                  />
                </div>
              )}

              {(shape === 'rectangle' ||
                shape === 'cylinder' ||
                shape === 'cone' ||
                shape === 'pyramid' ||
                shape === 'prism' ||
                shape === 'triprism' ||
                shape === 'trapezoid') && (
                <div className={shape === 'pyramid' || shape === 'prism' || shape === 'triprism' || shape === 'trapezoid' ? 'col-span-full' : ''}>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.15em] mb-2.5 ml-1 text-secondary">Height (h)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={params.h}
                    onChange={e => updateParam('h', e.target.value)}
                    className="w-full px-5 py-3.5 rounded-2xl bg-display border-strong outline-none text-xl font-mono focus:ring-1 focus:ring-amber/40 transition-all shadow-inner"
                    style={{ background: 'var(--bg-display)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
                  />
                </div>
              )}
            </div>
          </GlassCard>
        </div>

        {/* Results Column */}
        <div className="space-y-6">
          <GlassCard className="relative overflow-hidden border-amber/20 bg-amber/[0.03] shadow-2xl">
            <div className="absolute top-0 right-0 p-5 z-20">
              <ResultActions
                latex={result.formulas ? Object.values(result.formulas).join('\\\\') : ''}
                result={`Geometry Analysis: ${shape}`}
              />
            </div>

            <h3 className="text-[11px] font-extrabold uppercase tracking-[0.25em] mb-10 text-muted">Analytic Metrics</h3>

            <div className="space-y-10">
              {'error' in result ? (
                <div className="flex items-center gap-3 p-6 rounded-2xl bg-red-500/10 border border-red-500/20">
                  <AlertCircle className="text-red-400" size={20} />
                  <p className="text-sm font-bold text-red-400">{result.error}</p>
                </div>
              ) : (
                <>
                  {result.volume !== undefined && (
                    <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
                      <div className="flex justify-between items-end mb-3">
                        <span className="text-[11px] font-extrabold uppercase tracking-widest text-secondary opacity-70">Total Volume</span>
                        <MathRenderer math={result.formulas?.volume || ''} className="text-xs opacity-70" />
                      </div>
                      <div className="text-5xl font-black tracking-tight text-amber drop-shadow-sm">
                        {parseFloat(result.volume.toFixed(4)).toLocaleString()}
                      </div>
                    </motion.div>
                  )}

                  {result.area !== undefined && (
                    <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.08 }}>
                      <div className="flex justify-between items-end mb-3">
                        <span className="text-[11px] font-extrabold uppercase tracking-widest text-secondary opacity-70">
                          {result.volume !== undefined ? 'Total Surface Area' : 'Area'}
                        </span>
                        <MathRenderer math={result.formulas?.area || ''} className="text-xs opacity-70" />
                      </div>
                      <div className={`text-5xl font-black tracking-tight drop-shadow-sm ${result.volume !== undefined ? 'text-primary' : 'text-amber'}`}>
                        {parseFloat(result.area.toFixed(4)).toLocaleString()}
                      </div>
                    </motion.div>
                  )}

                  {result.perimeter !== undefined && (
                    <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.14 }}>
                      <div className="flex justify-between items-end mb-3">
                        <span className="text-[11px] font-extrabold uppercase tracking-widest text-secondary opacity-70">
                          {shape === 'sector' ? 'Arc Length' : 'Perimeter'}
                        </span>
                        <MathRenderer math={result.formulas?.perimeter || ''} className="text-xs opacity-70" />
                      </div>
                      <div className="text-5xl font-black tracking-tight text-primary drop-shadow-sm">
                        {parseFloat(result.perimeter.toFixed(4)).toLocaleString()}
                      </div>
                    </motion.div>
                  )}
                </>
              )}
            </div>
          </GlassCard>

          <div className="glass p-8 rounded-[2rem] border-white/5 space-y-5 bg-white/[0.01] shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl glass-amber flex items-center justify-center">
                <Sigma className="text-amber" size={20} />
              </div>
              <p className="text-xs font-black uppercase tracking-[0.1em]">Mathematical Verification</p>
            </div>
            <p className="text-[12px] text-muted leading-relaxed font-medium">
              Double-precision 64-bit geometric evaluation. Pyramids and cones apply exact <strong>V = ⅓Bh</strong> Cavalieri scaling with Pythagorean slant-height surface area derivations; triangles enforce Heron&apos;s inequality check.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
