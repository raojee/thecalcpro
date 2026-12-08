import { useState, useEffect } from 'react'
import { useSearch } from '@tanstack/react-router'
import { compile, derivative } from 'mathjs'
import StepByStep from './ui/StepByStep'
import AIHint from './ui/AIHint'

type CalcMode = 'derivative' | 'integral' | 'limit'

interface StepItem {
  label: string
  expression: string
  explanation: string
}

interface SolvedResult {
  result: string
  steps: StepItem[]
}

const MODE_META: Record<
  CalcMode,
  {
    label: string
    prefix: string
    placeholder: string
    cta: string
    examples: string[]
    strategy: string
    tips: string[]
  }
> = {
  derivative: {
    label: 'Derivative (d/dx)',
    prefix: 'd/dx',
    placeholder: 'e.g. x^2 + 3x',
    cta: 'Differentiate →',
    examples: ['x^2 + 3x + 2', 'sin(x) * x', 'e^x + log(x)', 'x^3 - 4x^2 + 5'],
    strategy:
      "To differentiate this function, we identify its core structure (polynomial, trigonometric, or exponential) and apply the corresponding rules. If it's a composite function, the Chain Rule is essential.",
    tips: [
      'Always simplify the expression before differentiating.',
      "For products of functions, remember the Product Rule: (fg)' = f'g + fg'.",
      'Trig functions like sin(x) and cos(x) follow cyclic derivative patterns.',
    ],
  },
  integral: {
    label: 'Definite Integral (∫)',
    prefix: '∫ f(x)dx',
    placeholder: 'e.g. x^2 + 1',
    cta: 'Integrate →',
    examples: ['x^2', 'sin(x)', 'e^x', '3*x^2 - 2*x + 1'],
    strategy:
      "We evaluate the definite integral ∫[a, b] f(x) dx using Composite Simpson's Rule with 1,000 subintervals for high-precision numerical integration.",
    tips: [
      'Ensure f(x) is continuous on the interval [a, b].',
      'Use standard math syntax like x^2, sin(x), exp(x), or sqrt(x).',
      'Swapping limits a and b negates the value of the definite integral.',
    ],
  },
  limit: {
    label: 'Limit (lim)',
    prefix: 'lim f(x)',
    placeholder: 'e.g. sin(x)/x',
    cta: 'Evaluate Limit →',
    examples: ['sin(x)/x', '(x^2 - 1)/(x - 1)', '(1 + 1/x)^x', 'cos(x)'],
    strategy:
      'We evaluate the behavior of f(x) as x approaches the target value from both the left (x → c⁻) and the right (x → c⁺), or for large |x| when approaching ±∞.',
    tips: [
      'Indeterminate forms like 0/0 often have finite limits.',
      'Type inf or -inf in the target box to evaluate limits at infinity.',
      'A two-sided limit exists only if both left and right limits agree.',
    ],
  },
}

function formatNum(n: number): string {
  if (!Number.isFinite(n)) return String(n)
  if (Math.abs(n) < 1e-10) return '0'
  return Number(n.toPrecision(8)).toString()
}

function solveDerivative(expr: string): SolvedResult {
  const d = derivative(expr, 'x')
  const result = d.toString()
  return {
    result: `f'(x) = ${result}`,
    steps: [
      {
        label: 'Function Identification',
        expression: `f(x) = ${expr}`,
        explanation: 'Analyzing the given expression to select the appropriate differentiation rules.',
      },
      {
        label: 'Applying Rules',
        expression: `\\frac{d}{dx}[${expr}]`,
        explanation: 'Applying the power rule, product/quotient rule, or chain rule.',
      },
      {
        label: 'Final Result',
        expression: `f'(x) = ${result}`,
        explanation: 'The final symbolic derivative.',
      },
    ],
  }
}

function solveIntegral(expr: string, lowerStr: string, upperStr: string): SolvedResult {
  const a = Number(lowerStr)
  const b = Number(upperStr)
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error('Lower and upper bounds must be valid numbers.')
  }

  const compiled = compile(expr)
  const evalAt = (x: number): number => {
    const val = Number(compiled.evaluate({ x }))
    if (!Number.isFinite(val)) {
      throw new Error(`Function is undefined or non-finite at x = ${formatNum(x)}.`)
    }
    return val
  }

  const n = 1000
  const h = (b - a) / n
  let sum = evalAt(a) + evalAt(b)
  for (let i = 1; i < n; i++) {
    const x = a + i * h
    sum += (i % 2 === 0 ? 2 : 4) * evalAt(x)
  }
  const area = (h / 3) * sum
  const formatted = formatNum(area)

  return {
    result: `∫[${a}, ${b}] (${expr}) dx ≈ ${formatted}`,
    steps: [
      {
        label: 'Definite Integral Setup',
        expression: `\\int_{${a}}^{${b}} (${expr})\\,dx`,
        explanation: `Integrating f(x) = ${expr} over the closed interval [${a}, ${b}].`,
      },
      {
        label: "Composite Simpson's Rule",
        expression: `h = \\frac{${b} - ${a}}{${n}} = ${formatNum(h)}`,
        explanation: `Partitioning [${a}, ${b}] into ${n} equal subintervals to approximate the signed area.`,
      },
      {
        label: 'Final Result',
        expression: `\\int_{${a}}^{${b}} (${expr})\\,dx \\approx ${formatted}`,
        explanation: 'Evaluated definite integral value.',
      },
    ],
  }
}

function solveLimit(expr: string, targetStr: string): SolvedResult {
  const compiled = compile(expr)
  const evalAt = (x: number): number => Number(compiled.evaluate({ x }))
  const trimmed = targetStr.trim().toLowerCase()

  if (trimmed === 'inf' || trimmed === '+inf' || trimmed === 'infinity') {
    const samples = [1e3, 1e5, 1e7].map(evalAt).filter(Number.isFinite)
    if (samples.length === 0) throw new Error('Could not evaluate limit as x → ∞.')
    const last = samples[samples.length - 1]
    const formatted = Math.abs(last) > 1e12 ? '∞' : formatNum(last)
    return {
      result: `lim(x → ∞) ${expr} = ${formatted}`,
      steps: [
        {
          label: 'Limit Setup',
          expression: `\\lim_{x \\to \\infty} (${expr})`,
          explanation: 'Evaluating the end behavior of f(x) as x grows without bound.',
        },
        {
          label: 'Asymptotic Sampling',
          expression: `f(10^7) \\approx ${formatted}`,
          explanation: 'Sampling progressively larger positive values of x.',
        },
        {
          label: 'Final Result',
          expression: `\\lim_{x \\to \\infty} (${expr}) = ${formatted}`,
          explanation: 'Estimated limit as x approaches infinity.',
        },
      ],
    }
  }

  if (trimmed === '-inf' || trimmed === '-infinity') {
    const samples = [-1e3, -1e5, -1e7].map(evalAt).filter(Number.isFinite)
    if (samples.length === 0) throw new Error('Could not evaluate limit as x → -∞.')
    const last = samples[samples.length - 1]
    const formatted = Math.abs(last) > 1e12 ? '-∞' : formatNum(last)
    return {
      result: `lim(x → -∞) ${expr} = ${formatted}`,
      steps: [
        {
          label: 'Limit Setup',
          expression: `\\lim_{x \\to -\\infty} (${expr})`,
          explanation: 'Evaluating the end behavior of f(x) as x → -∞.',
        },
        {
          label: 'Asymptotic Sampling',
          expression: `f(-10^7) \\approx ${formatted}`,
          explanation: 'Sampling progressively larger negative values of x.',
        },
        {
          label: 'Final Result',
          expression: `\\lim_{x \\to -\\infty} (${expr}) = ${formatted}`,
          explanation: 'Estimated limit as x approaches negative infinity.',
        },
      ],
    }
  }

  const c = Number(trimmed)
  if (!Number.isFinite(c)) {
    throw new Error('Approach value must be a number, "inf", or "-inf".')
  }

  const eps = 1e-6
  const left = evalAt(c - eps)
  const right = evalAt(c + eps)

  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new Error(`Limit does not converge cleanly near x = ${c}.`)
  }

  if (Math.abs(left - right) > 1e-2) {
    return {
      result: `Limit does not exist (left ≈ ${formatNum(left)}, right ≈ ${formatNum(right)})`,
      steps: [
        {
          label: 'Limit Setup',
          expression: `\\lim_{x \\to ${c}} (${expr})`,
          explanation: `Checking left-hand and right-hand behavior around x = ${c}.`,
        },
        {
          label: 'One-Sided Limits',
          expression: `L^- \\approx ${formatNum(left)},\\quad L^+ \\approx ${formatNum(right)}`,
          explanation: 'Left-hand and right-hand limits do not match.',
        },
        {
          label: 'Conclusion',
          expression: `\\text{DNE (Does Not Exist)}`,
          explanation: 'Because L⁻ ≠ L⁺, the two-sided limit does not exist.',
        },
      ],
    }
  }

  const avg = formatNum((left + right) / 2)
  return {
    result: `lim(x → ${c}) ${expr} = ${avg}`,
    steps: [
      {
        label: 'Limit Setup',
        expression: `\\lim_{x \\to ${c}} (${expr})`,
        explanation: `Evaluating f(x) as x approaches ${c} from both sides.`,
      },
      {
        label: 'Two-Sided Approach',
        expression: `f(${c} - 10^{-6}) \\approx ${formatNum(left)},\\quad f(${c} + 10^{-6}) \\approx ${formatNum(right)}`,
        explanation: 'Both one-sided limits converge to the same value.',
      },
      {
        label: 'Final Result',
        expression: `\\lim_{x \\to ${c}} (${expr}) = ${avg}`,
        explanation: 'Evaluated two-sided limit.',
      },
    ],
  }
}

export default function CalculusSolver({ initialMode = 'derivative' }: { initialMode?: CalcMode } = {}) {
  // Engine Hydration: Read smart query from URL if present
  const search = useSearch({ strict: false }) as { query?: string }
  const [mode, setMode] = useState<CalcMode>(initialMode)
  const [input, setInput] = useState(search.query || '')

  useEffect(() => {
    setMode(initialMode)
    setSolved(null)
    setError('')
  }, [initialMode])
  const [lowerBound, setLowerBound] = useState('0')
  const [upperBound, setUpperBound] = useState('2')
  const [limitTarget, setLimitTarget] = useState('0')
  const [solved, setSolved] = useState<SolvedResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const meta = MODE_META[mode]

  const handleSolve = () => {
    if (!input.trim()) {
      setError('Please enter a function.')
      return
    }
    setError('')
    setLoading(true)
    try {
      if (mode === 'derivative') {
        setSolved(solveDerivative(input))
      } else if (mode === 'integral') {
        setSolved(solveIntegral(input, lowerBound, upperBound))
      } else {
        setSolved(solveLimit(input, limitTarget))
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not evaluate expression.')
    } finally {
      setLoading(false)
    }
  }

  // Auto-solve if hydrated on mount
  useEffect(() => {
    if (search.query) {
      handleSolve()
    }
  }, [])

  const switchMode = (nextMode: CalcMode) => {
    setMode(nextMode)
    setSolved(null)
    setError('')
  }

  return (
    <div className="space-y-6">
      {/* Mode Switcher Tabs */}
      <div
        className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl"
        style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}
        role="tablist"
        aria-label="Calculus operation mode"
      >
        {(Object.keys(MODE_META) as CalcMode[]).map(m => {
          const active = mode === m
          return (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => switchMode(m)}
              className="py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all"
              style={{
                background: active ? 'var(--amber)' : 'transparent',
                color: active ? '#1a0f00' : 'var(--text-secondary)',
              }}
            >
              {MODE_META[m].label}
            </button>
          )
        })}
      </div>

      <div className="rounded-2xl p-5" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}>
        <div className="flex justify-between items-center mb-4">
          <label htmlFor="calculus-input" className="block text-xs font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
            Enter Function f(x)
          </label>
          <AIHint strategy={meta.strategy} tips={meta.tips} />
        </div>

        <div className="flex gap-2">
          <span
            className="flex items-center px-3 rounded-xl font-mono text-sm sm:text-base whitespace-nowrap"
            style={{ background: 'var(--bg-display)', border: '1px solid var(--border-strong)', color: 'var(--text-secondary)' }}
          >
            {meta.prefix}
          </span>
          <input
            id="calculus-input"
            type="text"
            value={input}
            onChange={e => { setInput(e.target.value); setError('') }}
            onKeyDown={e => e.key === 'Enter' && handleSolve()}
            placeholder={meta.placeholder}
            className="flex-1 px-4 py-3 rounded-xl text-base font-mono outline-none transition-all duration-150"
            style={{
              background: 'var(--bg-display)',
              border: `1px solid ${error ? '#f87171' : 'var(--border-strong)'}`,
              color: 'var(--text-primary)',
            }}
          />
        </div>

        {/* Mode-specific bounds */}
        {mode === 'integral' && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div>
              <label htmlFor="integral-lower" className="block text-[11px] uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                Lower Bound (a)
              </label>
              <input
                id="integral-lower"
                type="text"
                value={lowerBound}
                onChange={e => { setLowerBound(e.target.value); setError('') }}
                className="w-full px-3 py-2 rounded-xl text-sm font-mono outline-none"
                style={{ background: 'var(--bg-display)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
              />
            </div>
            <div>
              <label htmlFor="integral-upper" className="block text-[11px] uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                Upper Bound (b)
              </label>
              <input
                id="integral-upper"
                type="text"
                value={upperBound}
                onChange={e => { setUpperBound(e.target.value); setError('') }}
                className="w-full px-3 py-2 rounded-xl text-sm font-mono outline-none"
                style={{ background: 'var(--bg-display)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
              />
            </div>
          </div>
        )}

        {mode === 'limit' && (
          <div className="mt-3">
            <label htmlFor="limit-target" className="block text-[11px] uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
              As x approaches (number, inf, or -inf)
            </label>
            <input
              id="limit-target"
              type="text"
              value={limitTarget}
              onChange={e => { setLimitTarget(e.target.value); setError('') }}
              className="w-full sm:w-48 px-3 py-2 rounded-xl text-sm font-mono outline-none"
              style={{ background: 'var(--bg-display)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
            />
          </div>
        )}

        {error && <p className="mt-2 text-xs" style={{ color: '#f87171' }}>{error}</p>}

        <div className="flex flex-wrap gap-2 mt-3">
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Examples:</span>
          {meta.examples.map(ex => (
            <button
              key={ex}
              type="button"
              onClick={() => { setInput(ex); setSolved(null); setError('') }}
              className="text-xs px-2.5 py-1 rounded-lg font-mono transition-all"
              style={{ background: 'var(--bg-surface-3)', color: 'var(--text-secondary)' }}
            >
              {ex}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleSolve}
          className="amber-btn mt-4 w-full flex items-center justify-center gap-2"
          disabled={loading}
        >
          {loading ? (
            <span className="w-4 h-4 border-2 border-[#1a0f00] border-t-transparent rounded-full animate-spin-slow" />
          ) : meta.cta}
        </button>
      </div>

      {solved && <StepByStep result={solved.result} steps={solved.steps} />}

      <div className="rounded-2xl p-5" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}>
        <h3 className="font-semibold mb-3 text-sm" style={{ color: 'var(--text-primary)' }}>Core Calculus Rules</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { name: 'Power Rule', formula: 'd/dx [x^n] = nx^(n-1)' },
            { name: 'Product Rule', formula: "[fg]' = f'g + fg'" },
            { name: 'Chain Rule', formula: "d/dx [f(g(x))] = f'(g(x))g'(x)" },
            { name: 'Fundamental Theorem', formula: '∫[a,b] f(x)dx = F(b) - F(a)' },
          ].map(({ name, formula }) => (
            <div key={name} className="rounded-xl p-3" style={{ background: 'var(--bg-surface-3)' }}>
              <div className="text-[10px] uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>{name}</div>
              <div className="font-mono text-xs" style={{ color: 'var(--amber)' }}>{formula}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
