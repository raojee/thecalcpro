import { createFileRoute, Link } from '@tanstack/react-router'
import PercentageCalculator from '../components/PercentageCalculator'
import FAQSection from '../components/ui/FAQSection'

export const Route = createFileRoute('/percentage')({
  head: () => ({
    meta: [
      { title: 'Percentage Calculator — What % of X Is Y? (Free, Instant)' },
      {
        name: 'description',
        content:
          'Free percentage calculator: what is 15% of 80 (= 12)? 30 is what % of 120 (= 25%)? Plus % increase/decrease, percentage difference, discounts and tax — instant answers.',
      },
      {
        name: 'keywords',
        content:
          'percentage calculator, percentage calculator online, percent change calculator, percentage difference calculator, discount calculator, tax calculator, what percent of calculator',
      },
      { property: 'og:title', content: 'Percentage Calculator Online (Free) — % Change & Difference | TheCalcPro' },
      { property: 'og:description', content: 'Free percentage calculator. Find what percent one number is of another, plus percentage increase/decrease, percentage difference and discounts.' },
      { name: 'twitter:title', content: 'Percentage Calculator Online (Free) — % Change & Difference | TheCalcPro' },
      { name: 'twitter:description', content: 'Free percentage calculator. Find what percent one number is of another, plus percentage increase/decrease, percentage difference and discounts.' },
      { property: 'og:url', content: 'https://thecalcpro.com/percentage' },
      { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' },
    ],
  }),
  component: PercentagePage,
})

const FAQS = [
  {
    q: 'How do I calculate what percentage one number is of another?',
    a: 'Use the formula: Percentage = (Part ÷ Whole) × 100. For example, if you scored 42 out of 50 on a test, your percentage is (42 ÷ 50) × 100 = 84%. This formula works for any situation where you need to express a part as a fraction of a total.',
  },
  {
    q: 'What is the difference between percentage change and percentage difference?',
    a: 'Percentage change measures how much a value has increased or decreased relative to its original value: ((New − Old) / Old) × 100%. Percentage difference compares two values symmetrically using their average as the reference: |V1 − V2| / ((V1 + V2) / 2) × 100%. Use percentage change when there is a clear "before" and "after"; use percentage difference when comparing two independent measurements.',
  },
  {
    q: 'How do I calculate a discount price?',
    a: 'To find the discounted price, calculate the discount amount first: Discount = Original Price × (Discount % ÷ 100). Then subtract: Sale Price = Original Price − Discount. For example, a $120 item at 25% off: Discount = 120 × 0.25 = $30, so the sale price is $120 − $30 = $90.',
  },
  {
    q: 'How do I add sales tax to a price?',
    a: 'Multiply the pre-tax price by (1 + Tax Rate / 100). For example, if an item costs $45.00 and the sales tax is 8.5%, the total is 45 × 1.085 = $48.83. This single-step formula gives you the tax-inclusive price directly.',
  },
]

function PercentagePage() {
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Percentage Calculator Online",
    "alternateName": [
      "Percentage Calculator",
      "Percent Change Calculator",
      "Percentage Difference Calculator",
      "Discount & Tax Calculator"
    ],
    "url": "https://thecalcpro.com/percentage",
    "applicationCategory": "EducationalApplication",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a,
      },
    })),
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://thecalcpro.com" },
      { "@type": "ListItem", "position": 2, "name": "Percentage Calculator Online", "item": "https://thecalcpro.com/percentage" }
    ]
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 animate-fade-in">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
          Percentage Calculator Online
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Free online percentage calculator for finding % of a number, percentage change, and percentage difference.
        </p>
      </div>
      <PercentageCalculator />

      {/* Percentage Topic Cluster Links */}
      <section aria-label="Related Percentage Calculators" className="mt-12">
        <h2 className="text-lg font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
          Specialized Percentage Calculators
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { slug: 'percentage-difference-calculator', title: 'Percentage Difference Calculator', sub: 'Symmetric % difference: |A − B| / ((A + B)/2) × 100%' },
            { slug: 'percentage-change-calculator', title: 'Percentage Change Calculator', sub: 'Percentage increase & decrease from old to new' },
          ].map(item => (
            <Link
              key={item.slug}
              to="/solvers/$slug"
              params={{ slug: item.slug }}
              className="p-3.5 rounded-xl border transition-all hover:border-amber/40 group"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
            >
              <div className="text-sm font-semibold group-hover:text-amber transition-colors" style={{ color: 'var(--text-primary)' }}>
                {item.title}
              </div>
              <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {item.sub}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SEO Content Article */}
      <article className="mt-16 space-y-6" style={{ color: 'var(--text-secondary)' }}>
        <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
          How to Calculate Percentages
        </h2>
        <p className="leading-relaxed">
          A percentage represents a number as a fraction of 100. The word itself comes from the Latin
          <em> per centum</em>, meaning "by the hundred." Percentages are used everywhere — from
          grading exams and calculating tips, to analyzing financial returns and interpreting
          statistical data. TheCalcPro's percentage calculator handles the three most common scenarios:
          finding what percent a number is of another, calculating percentage change between two values,
          and computing the percentage difference between any two quantities.
        </p>

        <h3 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
          The Three Core Percentage Formulas
        </h3>
        <ul className="list-disc pl-6 space-y-3 leading-relaxed">
          <li>
            <strong>Percentage of a number:</strong> P = (Part ÷ Whole) × 100.
            Variables: <em>Part</em> is the value you're measuring, <em>Whole</em> is the total reference value.
          </li>
          <li>
            <strong>Percentage change:</strong> ΔP = ((New Value − Old Value) ÷ Old Value) × 100%.
            A positive result indicates an increase; a negative result indicates a decrease.
          </li>
          <li>
            <strong>Percentage difference:</strong> D = |V₁ − V₂| ÷ ((V₁ + V₂) / 2) × 100%.
            This symmetric formula uses the average as the denominator, making it ideal for comparing
            two independent measurements.
          </li>
        </ul>

        <h3 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
          Real-World Example: Calculating a Salary Raise
        </h3>
        <p className="leading-relaxed">
          Suppose your annual salary increased from <strong>$52,000</strong> to <strong>$56,160</strong>.
          What percentage raise did you receive?
        </p>
        <ol className="list-decimal pl-6 space-y-2 leading-relaxed">
          <li><strong>Find the difference:</strong> $56,160 − $52,000 = <strong>$4,160</strong></li>
          <li><strong>Divide by the original:</strong> $4,160 ÷ $52,000 = <strong>0.08</strong></li>
          <li><strong>Multiply by 100:</strong> 0.08 × 100 = <strong>8%</strong></li>
        </ol>
        <p className="leading-relaxed">
          Your salary increased by <strong>8%</strong>. This same formula applies to price increases,
          investment returns, population growth, and any other scenario involving relative change.
        </p>

        <h3 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
          Common Applications
        </h3>
        <p className="leading-relaxed">
          Percentages are essential in finance (interest rates, ROI), retail (discounts, markups, sales tax),
          academics (exam scores, GPA calculation), health (body fat percentage, nutrient daily values),
          and data science (accuracy metrics, error rates). Whether you're a student checking homework or a
          business owner calculating margins, this tool delivers instant, accurate results. For more advanced
          statistical analysis, try our <a href="/statistics" className="text-amber hover:underline">Statistics Engine</a>.
        </p>
      </article>

      {/* FAQ Section */}
      <div className="mt-12">
        <FAQSection items={FAQS} title="Percentage Calculator FAQ" />
      </div>
    </div>
  )
}
