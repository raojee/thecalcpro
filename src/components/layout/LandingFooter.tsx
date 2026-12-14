import { Link } from '@tanstack/react-router'
import { Github, Facebook, Youtube } from 'lucide-react'
import { FooterTelemetryStrip } from '../ui/UserTelemetry'

const FOOTER_LINKS = {
  Tools: [
    { label: 'Scientific', to: '/scientific' },
    { label: 'Algebra', to: '/algebra' },
    { label: 'Calculus', to: '/calculus' },
    { label: 'Graphing', to: '/grapher' },
    { label: 'Statistics', to: '/statistics' },
    { label: 'Probability', to: '/probability' },
  ],
  Resources: [
    { label: 'Geometry', to: '/geometry' },
    { label: 'Trigonometry', to: '/trigonometry' },
    { label: 'Matrix Calc', to: '/matrix' },
    { label: 'Converter', to: '/converter' },
    { label: 'Percentage', to: '/percentage' },
  ],
  Company: [
    { label: 'Blog', to: '/blog' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms of Service', to: '/terms-of-service' },
  ],
}

export default function LandingFooter() {
  return (
    <footer className="landing-footer">
      <div className="max-w-6xl mx-auto px-6">
        {/* Divider */}
        <div className="h-px w-full mb-16" style={{ background: 'linear-gradient(90deg, transparent, var(--border-strong), transparent)' }} />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1 space-y-6">
            <Link to="/" className="inline-block group transition-transform hover:scale-105">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center overflow-hidden border border-amber/20 bg-gradient-to-br from-amber/10 to-transparent shadow-[0_0_15px_rgba(255,107,0,0.15)] transition-all group-hover:border-amber/40 group-hover:shadow-[0_0_25px_rgba(255,107,0,0.25)]">
                <picture>
                  <source srcSet="/logo-icon.webp" type="image/webp" />
                  <img 
                    src="/logo.png" 
                    alt="TheCalcPro Logo" 
                    width="44" 
                    height="44" 
                    className="w-11 h-11 object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }}
                  />
                </picture>
                <span className="hidden font-black text-xs text-amber">CP</span>
              </div>
            </Link>
            <p className="text-xs leading-relaxed max-w-[200px]" style={{ color: 'var(--text-muted)' }}>
              The world-class math platform for students, engineers, and professionals.
            </p>
            {/* Social Icon Links */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://github.com/raojee"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TheCalcPro on GitHub"
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                style={{ background: 'var(--bg-surface-2)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-primary)'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--border-strong)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-secondary)'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--border)' }}
              >
                <Github size={16} stroke="currentColor" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61590309694532"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TheCalcPro on Facebook"
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                style={{ background: 'var(--bg-surface-2)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#1877F2'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(24,119,242,0.3)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-secondary)'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--border)' }}
              >
                <Facebook size={16} stroke="currentColor" />
              </a>
              <a
                href="https://www.youtube.com/@Thecalcpro"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TheCalcPro on YouTube"
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                style={{ background: 'var(--bg-surface-2)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#FF0000'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,0,0,0.25)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-secondary)'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--border)' }}
              >
                <Youtube size={16} stroke="currentColor" />
              </a>
              <a
                href="https://thecalcpro.blogspot.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TheCalcPro Official Blog on Blogger"
                title="TheCalcPro Blog"
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
                style={{ background: 'var(--bg-surface-2)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#FF5722'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(255,87,34,0.35)' }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-secondary)'; (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--border)' }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.5 10h-.75a.75.75 0 0 1-.75-.75V8.5A5.5 5.5 0 0 0 12.5 3h-4A5.5 5.5 0 0 0 3 8.5v7A5.5 5.5 0 0 0 8.5 21h7a5.5 5.5 0 0 0 5.5-5.5v-4A1.5 1.5 0 0 0 19.5 10Zm-11-2h4a1.25 1.25 0 0 1 0 2.5h-4a1.25 1.25 0 0 1 0-2.5Zm6.5 8h-6.5a1.25 1.25 0 0 1 0-2.5H15a1.25 1.25 0 0 1 0 2.5Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title} className="space-y-4">
              {/* p instead of h4: these are nav section labels, not content headings */}
              <p className="text-[10px] font-black uppercase tracking-[0.2em]" style={{ color: 'var(--text-primary)' }}>
                {title}
              </p>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-xs transition-colors"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Featured & Store Badges — Single Horizontal Line */}
        <div className="flex flex-row flex-wrap items-center gap-3 mb-12">
          <a
            href="https://www.producthunt.com/products/thecalcpro?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-thecalcpro"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 transition-transform duration-200 hover:scale-[1.02]"
          >
            <img
              alt="TheCalcPro - Free client-side math solver & graphing platform with steps | Product Hunt"
              width="250"
              height="54"
              loading="lazy"
              className="h-11 sm:h-[54px] w-auto"
              src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1318142&theme=dark&t=1794787735037"
            />
          </a>

          <a
            href="https://launchstag.com/p/thecalcpro"
            target="_blank"
            rel="noopener"
            className="inline-flex shrink-0 transition-transform duration-200 hover:scale-[1.02]"
          >
            <img
              src="https://launchstag.com/badge-light.svg"
              alt="Featured on Launchstag"
              width="198"
              height="62"
              loading="lazy"
              className="h-[50px] sm:h-[62px] w-auto"
            />
          </a>

          <a
            href="https://fazier.com/launches/thecalcpro.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 transition-transform duration-200 hover:scale-[1.02]"
          >
            <img
              src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=neutral"
              alt="Fazier badge"
              width="120"
              loading="lazy"
              className="h-11 sm:h-[54px] w-auto"
            />
          </a>

          <a
            href="https://twelve.tools"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 transition-transform duration-200 hover:scale-[1.02]"
          >
            <img
              src="https://twelve.tools/badge1-light.svg"
              alt="Featured on Twelve Tools"
              width="148"
              height="40"
              loading="lazy"
              className="h-11 sm:h-[54px] w-auto"
            />
          </a>

          <a
            href="https://chromewebstore.google.com/detail/thecalcpro-%E2%80%94-scientific-c/lalcepeafpnlelofnailmgihkpjpgljb"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get TheCalcPro on Chrome Web Store"
            className="inline-flex items-center gap-3 h-11 sm:h-[54px] px-4 rounded-xl shrink-0 transition-all duration-200 hover:scale-[1.02] hover:border-amber/40 no-underline"
            style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-strong)', color: 'var(--text-primary)' }}
          >
            <svg width="26" height="26" viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
              <circle cx="24" cy="24" r="20" fill="#4285F4" />
              <path d="M24 4a20 20 0 0 1 17.32 10H24a10 10 0 0 0-8.66 5L8.02 9.4A19.94 19.94 0 0 1 24 4z" fill="#EA4335" />
              <path d="M8.02 9.4 15.34 22A10 10 0 0 0 24 34l-7.32 9.6A20 20 0 0 1 8.02 9.4z" fill="#34A853" />
              <path d="M41.32 14A20 20 0 0 1 16.68 43.6L24 34a10 10 0 0 0 8.66-15H24v-5h17.32z" fill="#FBBC05" />
              <circle cx="24" cy="24" r="8" fill="#ffffff" />
              <circle cx="24" cy="24" r="6" fill="#4285F4" />
            </svg>
            <div className="leading-tight text-left">
              <div className="text-[9px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Available in the
              </div>
              <div className="text-xs sm:text-sm font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                Chrome Web Store
              </div>
            </div>
          </a>
        </div>

        {/* Live Environment & Client Telemetry Strip */}
        <FooterTelemetryStrip />

        {/* Bottom Bar */}
        <div className="h-px w-full mb-8" style={{ background: 'var(--border)' }} />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-8">
          <p className="text-[10px] font-mono" style={{ color: 'var(--text-secondary)' }}>
            © {new Date().getFullYear()} TheCalcPro. All rights reserved.
          </p>
          <p className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>
            Crafted with precision for mathematics.
          </p>
        </div>
      </div>
    </footer>
  )
}
