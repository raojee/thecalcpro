import { useState, useMemo } from 'react'
import { DollarSign, Percent, Clock, Calculator } from 'lucide-react'
import GlassCard from './ui/GlassCard'

type SolveTarget = 'interest' | 'principal' | 'rate' | 'time'

export default function SimpleInterestCalculator() {
  const [solveFor, setSolveFor] = useState<SolveTarget>('interest')
  const [principal, setPrincipal] = useState<string>('5000')
  const [rate, setRate] = useState<string>('5')
  const [time, setTime] = useState<string>('3')
  const [interestInput, setInterestInput] = useState<string>('750')

  const P = Math.max(0, parseFloat(principal) || 0)
  const rPct = Math.max(0, parseFloat(rate) || 0)
  const r = rPct / 100
  const t = Math.max(0, parseFloat(time) || 0)
  const Iin = Math.max(0, parseFloat(interestInput) || 0)

  const result = useMemo(() => {
    if (solveFor === 'interest') {
      const interest = P * r * t
      const total = P + interest
      const compoundTotal = P * Math.pow(1 + r, t)
      return {
        primaryLabel: 'Simple Interest (I)',
        primaryValue: interest,
        isCurrency: true,
        total,
        principal: P,
        ratePct: rPct,
        time: t,
        compoundInterest: compoundTotal - P,
        formulaUsed: `I = P × r × t = ${P.toLocaleString()} × ${r.toFixed(4)} × ${t} = $${interest.toFixed(2)}`,
      }
    }
    if (solveFor === 'principal') {
      const denom = r * t
      const calcP = denom > 0 ? Iin / denom : 0
      return {
        primaryLabel: 'Required Principal (P)',
        primaryValue: calcP,
        isCurrency: true,
        total: calcP + Iin,
        principal: calcP,
        ratePct: rPct,
        time: t,
        compoundInterest: calcP * (Math.pow(1 + r, t) - 1),
        formulaUsed: denom > 0
          ? `P = I ÷ (r × t) = ${Iin.toLocaleString()} ÷ (${r.toFixed(4)} × ${t}) = $${calcP.toFixed(2)}`
          : 'Enter a non-zero rate and time to solve for Principal.',
      }
    }
    if (solveFor === 'rate') {
      const denom = P * t
      const calcR = denom > 0 ? (Iin / denom) * 100 : 0
      return {
        primaryLabel: 'Annual Interest Rate (r)',
        primaryValue: calcR,
        isCurrency: false,
        suffix: '%',
        total: P + Iin,
        principal: P,
        ratePct: calcR,
        time: t,
        compoundInterest: P * (Math.pow(1 + calcR / 100, t) - 1),
        formulaUsed: denom > 0
          ? `r = (I ÷ (P × t)) × 100 = (${Iin.toLocaleString()} ÷ (${P.toLocaleString()} × ${t})) × 100 = ${calcR.toFixed(2)}%`
          : 'Enter a non-zero principal and time to solve for Rate.',
      }
    }
    // solveFor === 'time'
    const denom = P * r
    const calcT = denom > 0 ? Iin / denom : 0
    return {
      primaryLabel: 'Time Period (t)',
      primaryValue: calcT,
      isCurrency: false,
      suffix: ' years',
      total: P + Iin,
      principal: P,
      ratePct: rPct,
      time: calcT,
      compoundInterest: P * (Math.pow(1 + r, calcT) - 1),
      formulaUsed: denom > 0
        ? `t = I ÷ (P × r) = ${Iin.toLocaleString()} ÷ (${P.toLocaleString()} × ${r.toFixed(4)}) = ${calcT.toFixed(2)} years`
        : 'Enter a non-zero principal and rate to solve for Time.',
    }
  }, [solveFor, P, r, rPct, t, Iin])

  const formatUSD = (val: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(val)

  return (
    <div className="space-y-6 animate-fade-in">
      <GlassCard className="p-6 sm:p-8 border-amber/10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-xl font-black tracking-tight flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
            <Calculator className="text-amber" size={22} /> Simple Interest Solver (I = P × r × t)
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'interest', label: 'Find Interest (I)' },
              { id: 'principal', label: 'Find Principal (P)' },
              { id: 'rate', label: 'Find Rate (r)' },
              { id: 'time', label: 'Find Time (t)' },
            ] as const).map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSolveFor(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  solveFor === opt.id
                    ? 'bg-amber text-black'
                    : 'bg-[var(--bg-surface-2)] hover:border-amber/40 border border-[var(--border)]'
                }`}
                style={solveFor === opt.id ? undefined : { color: 'var(--text-secondary)' }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {solveFor !== 'principal' && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                <DollarSign size={14} /> Principal (P)
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={principal}
                onChange={e => setPrincipal(e.target.value)}
                className="w-full bg-[var(--bg-surface-2)] border border-[var(--border)] rounded-xl py-3 px-4 font-bold text-lg focus:outline-none focus:border-amber transition-colors"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>
          )}

          {solveFor !== 'rate' && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                <Percent size={14} /> Annual Rate (r %)
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={rate}
                onChange={e => setRate(e.target.value)}
                className="w-full bg-[var(--bg-surface-2)] border border-[var(--border)] rounded-xl py-3 px-4 font-bold text-lg focus:outline-none focus:border-amber transition-colors"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>
          )}

          {solveFor !== 'time' && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                <Clock size={14} /> Time (t in years)
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={time}
                onChange={e => setTime(e.target.value)}
                className="w-full bg-[var(--bg-surface-2)] border border-[var(--border)] rounded-xl py-3 px-4 font-bold text-lg focus:outline-none focus:border-amber transition-colors"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>
          )}

          {solveFor !== 'interest' && (
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                <DollarSign size={14} /> Interest Earned (I)
              </label>
              <input
                type="number"
                min="0"
                step="any"
                value={interestInput}
                onChange={e => setInterestInput(e.target.value)}
                className="w-full bg-[var(--bg-surface-2)] border border-[var(--border)] rounded-xl py-3 px-4 font-bold text-lg focus:outline-none focus:border-amber transition-colors"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>
          )}
        </div>
      </GlassCard>

      {/* Output Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <GlassCard className="p-5 border-amber/30">
          <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>
            {result.primaryLabel}
          </div>
          <div className="text-3xl font-black text-amber">
            {result.isCurrency
              ? formatUSD(result.primaryValue)
              : `${result.primaryValue.toFixed(2)}${result.suffix ?? ''}`}
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>
            Total Amount (A = P + I)
          </div>
          <div className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>
            {formatUSD(result.total)}
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>
            Annual Compound Equivalent
          </div>
          <div className="text-2xl font-black" style={{ color: 'var(--text-primary)' }}>
            {formatUSD(result.compoundInterest)}
          </div>
          <div className="text-[11px] mt-1" style={{ color: 'var(--text-muted)' }}>
            Interest if compounded yearly at {result.ratePct.toFixed(2)}%
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-4">
        <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>
          Step-by-Step Formula
        </div>
        <div className="font-mono text-sm" style={{ color: 'var(--text-primary)' }}>
          {result.formulaUsed}
        </div>
      </GlassCard>
    </div>
  )
}
