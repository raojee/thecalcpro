import { createFileRoute, notFound, Link } from '@tanstack/react-router'
import { solversData } from '../config/solversData'
import GlassCard from '../components/ui/GlassCard'
import ResultActions from '../components/ui/ResultActions'
import { BookOpen, HelpCircle, ArrowRight, Code, Check, Share2 } from 'lucide-react'
import { useState } from 'react'
import AdSlot from '../components/ui/AdSlot'
import { buildSolverSchema, serializeJsonLd } from '../utils/solverSchema'

// Solver engine modules
import GeometrySolver, { type Shape } from '../components/GeometrySolver'
import StatisticsCalculator from '../components/StatisticsCalculator'
import GraphPlotter from '../components/GraphPlotter'
import CalculusSolver from '../components/CalculusSolver'
import AlgebraSolver from '../components/AlgebraSolver'
import MatrixCalculator from '../components/MatrixCalculator'
import PercentageCalculator from '../components/PercentageCalculator'
import EquationSolver from '../components/EquationSolver'
import ScientificCalculator from '../components/ScientificCalculator'
import SolarPanelCalculator from '../components/SolarPanelCalculator'
import ElectricLoadCalculator from '../components/ElectricLoadCalculator'
import ConcreteSlabCalculator from '../components/ConcreteSlabCalculator'
import CashOnCashCalculator from '../components/CashOnCashCalculator'
import TDEECalculator from '../components/TDEECalculator'
import SleepCalculator from '../components/SleepCalculator'
import FIRECalculator from '../components/FIRECalculator'
import SimpleInterestCalculator from '../components/SimpleInterestCalculator'
import Dnd5eHpCalculator from '../components/Dnd5eHpCalculator'

const SEO_TITLE_OVERRIDES: Record<string, string> = {
  'pyramid-volume-calculator': 'Pyramid Volume Formula & Calculator (V = ⅓Bh) — Free',
  'relative-standard-deviation-calculator': 'RSD Calculator & Formula (%RSD = s/x̄ × 100) — Free',
  'derivative-calculator': 'Derivative Calculator with Steps — Free f′(x) d/dx Solver',
  'definite-integral-calculator': 'Definite Integral Calculator with Steps (Free Online)',
  'limit-calculator': 'Limit Calculator with Steps — Calculus lim(x→c) Solver',
  'sleep-calculator': 'Sleep Calculator: When to Go to Bed & Wake Up (90-Min Cycles)',
  'cylinder-volume-calculator': 'Cylinder Volume Calculator (V = πr²h) — Free with Steps',
  'exponent-calculator': 'Exponent Calculator (xⁿ, Negative & Fractional Powers) — Free',
  'mean-median-mode-calculator': 'Mean, Median, Mode & Range Calculator (Free Online)',
  't-test-calculator': "Student's T-Test & P-Value Calculator (Free Online)",
  'quadratic-equation-solver': 'Quadratic Equation Solver (ax² + bx + c = 0) — Steps',
  'polynomial-factoring-calculator': 'Polynomial Factoring Calculator — Factor Completely (Free)',
  'trapezoid-area-calculator': 'Trapezoid Area Calculator — A = ½(a + b)h (Free Steps)',
  'linear-equation-solver': 'Linear Equation Solver (ax + b = c) — Free with Steps',
  'system-of-equations-solver': 'System of Equations Solver (2×2 & 3×3) — Free Steps',
}

const CATEGORY_HUB_MAP: Record<
  string,
  { to: '/algebra' | '/calculus' | '/geometry' | '/statistics' | '/matrix' | '/percentage'; label: string }
> = {
  Algebra: { to: '/algebra', label: 'Algebra Solver' },
  Calculus: { to: '/calculus', label: 'Calculus Solver' },
  Geometry: { to: '/geometry', label: 'Geometry Calculator' },
  Statistics: { to: '/statistics', label: 'Statistics Calculator' },
  Matrix: { to: '/matrix', label: 'Matrix Calculator' },
  Percentage: { to: '/percentage', label: 'Percentage Calculator' },
}

const GEOMETRY_SLUG_MAP: Record<string, Shape> = {
  'pyramid-volume-calculator': 'pyramid',
  'cylinder-volume-calculator': 'cylinder',
  'volume-oblique-cylinder': 'cylinder',
  'sphere-volume-calculator': 'sphere',
  'cone-volume-calculator': 'cone',
  'rectangular-prism-volume-calculator': 'prism',
  'surface-area-triangular-prism': 'triprism',
  'triangle-area-calculator': 'triangle',
  'trapezoid-area-calculator': 'trapezoid',
  'sector-area-calculator': 'sector',
}

export const Route = createFileRoute('/solvers/$slug')({
  loader: ({ params }) => {
    const data = solversData.find(s => s.slug === params.slug)
    if (!data) throw notFound()
    return data
  },
  head: ({ loaderData }) => {
    const baseTitle = loaderData?.title || 'Math Solver'
    const slug = loaderData?.slug || ''
    // Keep <title> concise (<= 58 chars) and query-matched so Google never truncates it
    const fullTitle =
      SEO_TITLE_OVERRIDES[slug] ||
      (baseTitle.length <= 36
        ? `${baseTitle} (Free) — Step-by-Step`
        : `${baseTitle} (Free Online)`)
    return {
      meta: [
        { title: fullTitle },
        { name: 'description', content: loaderData?.description || '' },
        { name: 'keywords', content: loaderData?.keywords?.join(', ') || '' },
        { property: 'og:title', content: `${baseTitle} | TheCalcPro` },
        { property: 'og:description', content: loaderData?.description || '' },
        { property: 'og:url', content: `https://thecalcpro.com/solvers/${loaderData?.slug || ''}` },
        { name: 'twitter:title', content: fullTitle },
        { name: 'twitter:description', content: loaderData?.description || '' },
        { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' },
      ],
    }
  },
  component: SolverPageComponent,
})

function SolverPageComponent() {
  const solver = Route.useLoaderData()
  const [embedCopied, setEmbedCopied] = useState(false)
  const [shareCopied, setShareCopied] = useState(false)

  const getActiveExpression = () => {
    // 1. Specific solver inputs
    const primaryInput = document.querySelector('#algebra-input, #calculus-input') as HTMLInputElement
    if (primaryInput && primaryInput.value) return primaryInput.value

    // 2. Graph Plotter (multiple inputs)
    const graphInputs = document.querySelectorAll('input[placeholder*="Enter expression"]') as NodeListOf<HTMLInputElement>
    if (graphInputs.length > 0) {
      return Array.from(graphInputs).map(el => el.value).filter(v => v.trim()).join(',')
    }

    // 3. Statistics (textarea)
    const textArea = document.querySelector('textarea') as HTMLTextAreaElement
    if (textArea && textArea.value) return textArea.value

    // 4. Geometry and others (fallback)
    const inputs = Array.from(document.querySelectorAll('input[type="text"], input[type="number"]')) as HTMLInputElement[]
    const activeVals = inputs.map(el => el.value).filter(val => val.trim().length > 0)
    return activeVals.join(',')
  }

  const handleShareResult = () => {
    const activeExpression = getActiveExpression()
    const sharedUrl = `${window.location.origin}${window.location.pathname}${activeExpression ? `?query=${encodeURIComponent(activeExpression)}` : ''}`
    navigator.clipboard.writeText(sharedUrl)
    setShareCopied(true)
    setTimeout(() => setShareCopied(false), 3000)
  }

  const handleCopyEmbed = () => {
    const embedCode = `<div style="text-align:center;"><a href="https://thecalcpro.com/solvers/${solver.slug}" target="_blank" style="font-family:sans-serif;color:#f97316;text-decoration:none;font-weight:bold;">${solver.title} by TheCalcPro</a></div>`
    navigator.clipboard.writeText(embedCode)
    setEmbedCopied(true)
    setTimeout(() => setEmbedCopied(false), 3000)
  }

  // Unified @graph JSON-LD (WebPage + WebApplication/MathSolver + HowTo + Breadcrumb)
  const solverGraphSchema = buildSolverSchema(solver, { hasEngine: true })

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": solver.faqs.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer
      }
    }))
  }

  // Related calculators in the same category or solver type for internal PageRank & GEO discovery
  const categoryHub = CATEGORY_HUB_MAP[solver.category]
  const relatedSolvers = solversData
    .filter(s => s.slug !== solver.slug && (s.category === solver.category || s.type === solver.type))
    .slice(0, 8)
  const renderSolver = () => {
    switch (solver.type) {
      case 'geometry':
        return <GeometrySolver initialShape={GEOMETRY_SLUG_MAP[solver.slug] || 'pyramid'} />
      case 'statistics':
        return (
          <StatisticsCalculator
            focusMetric={solver.slug === 'relative-standard-deviation-calculator' ? 'rsd' : undefined}
          />
        )
      case 'grapher':
        return <GraphPlotter />
      case 'calculus': {
        const calcMode =
          solver.slug === 'definite-integral-calculator' || solver.slug === 'simpsons-rule-calculator'
            ? 'integral'
            : solver.slug === 'limit-calculator'
              ? 'limit'
              : 'derivative'
        return <CalculusSolver initialMode={calcMode} />
      }
      case 'matrix':
        return (
          <MatrixCalculator
            initialOp={solver.slug === 'eigenvalue-calculator' ? 'eigenA' : 'invA'}
          />
        )
      case 'algebra': {
        if (solver.slug === 'percentage-change-calculator' || solver.slug === 'percentage-difference-calculator') {
          return <PercentageCalculator />
        }
        if (solver.slug === 'system-of-equations-solver') {
          return <EquationSolver initialType="system" />
        }
        if (solver.slug === 'compound-interest-calculator') {
          return <FIRECalculator />
        }
        if (solver.slug === 'simple-interest-calculator') {
          return <SimpleInterestCalculator />
        }
        if (solver.slug === 'logarithm-calculator' || solver.slug === 'exponent-calculator') {
          return <ScientificCalculator />
        }
        return <AlgebraSolver />
      }
      case 'utility': {
        switch (solver.slug) {
          case 'solar-panel-calculator':    return <SolarPanelCalculator />
          case 'electric-load-calculator':  return <ElectricLoadCalculator />
          case 'concrete-slab-calculator':  return <ConcreteSlabCalculator />
          case 'cash-on-cash-calculator':   return <CashOnCashCalculator />
          case 'tdee-calculator':           return <TDEECalculator />
          case 'sleep-calculator':          return <SleepCalculator />
          case 'fire-calculator':           return <FIRECalculator />
          case 'dnd-5e-hp-calculator':      return <Dnd5eHpCalculator />
          default: return <AlgebraSolver />
        }
      }
      default:
        return <AlgebraSolver />
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:py-16 animate-fade-in">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(solverGraphSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }} />

      {/* Hero Section */}
      <div className="mb-16 grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 items-end">
        <div className="space-y-6">
           {/* Breadcrumbs */}
           <div className="flex items-center gap-2 text-[10px] font-semibold tracking-wider uppercase" style={{ color: 'var(--text-muted)' }}>
              <Link to="/" className="hover:text-amber transition-colors">Home</Link>
              <span className="opacity-35">&gt;</span>
              {categoryHub ? (
                <Link to={categoryHub.to} className="hover:text-amber transition-colors">
                  {categoryHub.label}
                </Link>
              ) : (
                <span>Solvers</span>
              )}
              <span className="opacity-35">&gt;</span>
              <span className="text-amber truncate">{solver.title}</span>
           </div>

          <div className="flex flex-wrap items-center gap-3">
             <span className="px-4 py-1 rounded-full bg-amber/10 text-amber text-[10px] font-black uppercase tracking-widest border border-amber/20">
               {solver.category}
             </span>
             <span className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
               Reviewed by <Link to="/about" className="underline hover:text-amber transition-colors">TheCalcPro Math &amp; Engineering Team</Link> · <time dateTime="2026-12-01">Updated Dec 2026</time>
             </span>
          </div>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-[0.9]" style={{ color: 'var(--text-primary)' }}>
            {solver.title.split(' ').slice(0, -1).join(' ')} <span className="text-amber">{solver.title.split(' ').pop()}</span>
          </h1>
          <p className="text-lg max-w-2xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {solver.subtitle}. {solver.description}
          </p>
        </div>
        
        <GlassCard className="hidden lg:flex items-center justify-between p-8 border-amber/20 bg-amber/[0.02]">
           <div className="space-y-1">
             <p className="text-[10px] font-black uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Ready to Export</p>
             <p className="text-sm font-bold">LaTeX & Result Actions</p>
           </div>
           <ResultActions latex="\text{Ready}" result={solver.title} />
        </GlassCard>
      </div>

      {/* Main Solver Engine with Suspense Boundary */}
      <div className="mb-12">
         {renderSolver()}
      </div>

      {/* Share & Embed Panel */}
      <div className="mb-16 max-w-2xl mx-auto">
         <GlassCard className="p-6 relative overflow-hidden group border-amber/10">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber/40 to-transparent" />
           <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
             <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-2xl glass-amber flex items-center justify-center shrink-0">
                 <Share2 size={24} className="text-amber" />
               </div>
               <div>
                 <h3 className="text-lg font-black uppercase tracking-tight" style={{ color: 'var(--text-primary)' }}>Share &amp; Embed</h3>
                 <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Share your exact result or embed this tool.</p>
               </div>
             </div>
             
             <div className="flex flex-col gap-3 w-full sm:w-auto">
               <button
                 onClick={handleShareResult}
                 className="flex items-center justify-center sm:justify-start gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all active:scale-95 border"
                 style={{ 
                   background: shareCopied ? 'rgba(34, 197, 94, 0.1)' : 'var(--bg-surface-2)',
                   color: shareCopied ? '#4ade80' : 'var(--text-primary)',
                   borderColor: shareCopied ? 'rgba(34, 197, 94, 0.2)' : 'var(--border)'
                 }}
               >
                 {shareCopied ? <Check size={16} /> : <Share2 size={16} />}
                 {shareCopied ? 'Result Copied!' : 'Share Active Result'}
               </button>
               
               <button
                 onClick={handleCopyEmbed}
                 className="flex items-center justify-center sm:justify-start gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all active:scale-95 border"
                 style={{ 
                   background: embedCopied ? 'rgba(34, 197, 94, 0.1)' : 'var(--bg-surface-2)',
                   color: embedCopied ? '#4ade80' : 'var(--text-primary)',
                   borderColor: embedCopied ? 'rgba(34, 197, 94, 0.2)' : 'var(--border)'
                 }}
               >
                 {embedCopied ? <Check size={16} /> : <Code size={16} />}
                 {embedCopied ? 'Embed Copied!' : 'Copy Embed Code'}
               </button>
             </div>
           </div>
           
           {/* Toast Notifications */}
           {shareCopied && (
             <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest border border-green-500/30 backdrop-blur-md animate-fade-in z-50 shadow-2xl whitespace-nowrap">
               Result link copied!
             </div>
           )}
           {embedCopied && (
             <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest border border-green-500/30 backdrop-blur-md animate-fade-in z-50 shadow-2xl whitespace-nowrap">
               Embed code copied!
             </div>
           )}
         </GlassCard>
      </div>

      {/* Programmatic Ad Slot below engine output */}
      <div className="flex justify-center mb-16">
         <AdSlot format="rectangle" />
      </div>

      {/* Core Mathematical Formula Box (GEO & Featured Snippet Magnet) */}
      {solver.formula && (
        <section aria-label="Core Formula" className="mb-12 p-6 rounded-3xl border" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber block mb-1">
                Core Mathematical Formula
              </span>
              <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                {solver.title} Equation
              </h2>
            </div>
            <code
              className="px-4 py-2.5 rounded-2xl font-mono text-sm sm:text-base font-bold text-amber"
              style={{ background: 'var(--bg-surface-2)', border: '1px solid rgba(255,157,46,0.25)' }}
            >
              {solver.formula}
            </code>
          </div>
          {solver.overview && (
            <p className="mt-4 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {solver.overview}
            </p>
          )}
        </section>
      )}

      {/* pSEO Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Step-by-Step Explanation */}
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center gap-4 mb-2">
              <div className="w-10 h-10 rounded-2xl glass-amber flex items-center justify-center">
                 <BookOpen size={20} className="text-amber" />
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight">Solution Methodology</h2>
           </div>
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {solver.steps.map((step, i) => (
                <GlassCard key={i} className="hover:border-amber/20 transition-all">
                   <div className="flex gap-4">
                      <span className="text-3xl font-black text-amber/20 italic">{String(i+1).padStart(2, '0')}</span>
                      <div className="space-y-1">
                         <h4 className="text-sm font-black uppercase tracking-wide" style={{ color: 'var(--text-primary)' }}>{step.title}</h4>
                         <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{step.content}</p>
                      </div>
                   </div>
                </GlassCard>
              ))}
           </div>
        </div>

        {/* FAQ Sidebar */}
        <div className="space-y-6">
           <div className="flex items-center gap-4 mb-2">
              <div className="w-10 h-10 rounded-2xl glass flex items-center justify-center">
                 <HelpCircle size={20} style={{ color: 'var(--text-secondary)' }} />
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight">Common Questions</h2>
           </div>
           <div className="space-y-4">
              {solver.faqs.map((faq, i) => (
                <details key={i} className="group glass rounded-2xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
                   <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                      <span className="text-[11px] font-black uppercase tracking-wide pr-4" style={{ color: 'var(--text-secondary)' }}>{faq.question}</span>
                      <ArrowRight size={14} style={{ color: 'var(--text-muted)' }} className="group-open:rotate-90 transition-transform" />
                   </summary>
                   <div className="px-5 pb-5 text-xs leading-relaxed border-t pt-4" style={{ color: 'var(--text-muted)', borderColor: 'var(--border)' }}>
                      {faq.answer}
                   </div>
                </details>
              ))}
           </div>
        </div>
      </div>

      {/* Related Solvers Directory — Eliminates Orphan Pages & Passes Internal PageRank */}
      {relatedSolvers.length > 0 && (
        <section aria-label="Related Calculators" className="mt-16 pt-12 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="mb-6">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber">
              Explore More in {solver.category}
            </span>
            <h2 className="text-xl font-black uppercase tracking-tight mt-1" style={{ color: 'var(--text-primary)' }}>
              Related {solver.category} Calculators &amp; Solvers
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedSolvers.map(rel => (
              <Link
                key={rel.slug}
                to="/solvers/$slug"
                params={{ slug: rel.slug }}
                className="p-4 rounded-2xl border transition-all hover:border-amber/40 group"
                style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
              >
                <h3 className="text-xs font-bold mb-1 group-hover:text-amber transition-colors" style={{ color: 'var(--text-primary)' }}>
                  {rel.title}
                </h3>
                <p className="text-[11px] line-clamp-2 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {rel.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CLS-Stable Ad Slot Placeholder */}
      <div className="mt-20 flex justify-center">
         <AdSlot format="rectangle" />
      </div>
    </div>
  )
}

