import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { ThemeProvider } from '../context/ThemeContext'
import AppLayout from '../components/layout/AppLayout'
import { NotFoundPage } from '../components/NotFound'
import { ADS_CONFIG } from '../config/adsConfig'
import '../styles.css'


export const Route = createRootRoute({
  notFoundComponent: NotFoundPage,
  head: (ctx) => {
    // Derive the active pathname from the deepest (leaf) match
    const pathname = ctx.matches[ctx.matches.length - 1]?.pathname ?? '/'
    // Guard: never emit unresolved route patterns (containing $) or trailing slashes as canonical URLs
    const cleanPath = pathname.includes('$') ? '/' : (pathname.replace(/\/+$/, '') || '/')
    const canonicalUrl = `https://thecalcpro.com${cleanPath === '/' ? '' : cleanPath}`

    return ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'TheCalcPro (Calc Solver Pro) — Free Online Math Solver' },
      {
        name: 'description',
        content:
          'TheCalcPro (Calc Solver Pro) is a free online math solver with step-by-step Calculus Solver, Algebra Solver, Scientific Calculator, Graphing & Matrix tools.',
      },
      { property: 'og:title', content: 'TheCalcPro (Calc Solver Pro) — Free Online Math Solver' },
      { property: 'og:site_name', content: 'TheCalcPro' },
      { property: 'og:description', content: 'TheCalcPro (Calc Solver Pro) — Free all-in-one online math solver. Algebra, Calculus, Trigonometry, Graphing, Matrix and 60+ step-by-step calculators.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://thecalcpro.com' },
      { property: 'og:image', content: 'https://thecalcpro.com/og-image.jpg' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:type', content: 'image/jpeg' },
      { property: 'og:image:alt', content: 'TheCalcPro (Calc Solver Pro) — Free Online Math Solver & Calculators' },
      { property: 'og:locale', content: 'en_US' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: 'https://thecalcpro.com/og-image.jpg' },
      { name: 'twitter:image:alt', content: 'TheCalcPro (Calc Solver Pro) — Free Online Math Solver & Calculators' },
      { name: 'twitter:title', content: 'TheCalcPro (Calc Solver Pro) — Free Online Math Solver' },
      { name: 'twitter:description', content: 'TheCalcPro (Calc Solver Pro) — Free all-in-one online math solver. Algebra, Calculus, Trigonometry, Graphing, Matrix and 60+ step-by-step calculators.' },
      { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' },
      { name: 'msvalidate.01', content: 'DDD20F71367DCDDBDF2E4AA3D57271B7' },
      { name: 'theme-color', content: '#ff9d2e' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'preconnect', href: 'https://cdn.jsdelivr.net', crossOrigin: 'anonymous' },
      { rel: 'dns-prefetch', href: 'https://www.googletagmanager.com' },
      { rel: 'dns-prefetch', href: 'https://pagead2.googlesyndication.com' },
      { rel: 'canonical', href: canonicalUrl },
      { rel: 'manifest', href: '/manifest.json' },
      { rel: 'icon', href: '/favicon.ico', sizes: '192x192' },
      { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icons/icon-192.png' },
      { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/icons/icon-512.png' },
      { rel: 'apple-touch-icon', sizes: '192x192', href: '/icons/icon-192.png' },
    ],

    scripts: [
      ...(ADS_CONFIG.isAdSenseApproved
        ? [
            {
              async: true as const,
              src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8138211887478220',
              crossOrigin: 'anonymous' as const,
            },
          ]
        : []),

      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebSite',
              '@id': 'https://thecalcpro.com/#website',
              name: 'TheCalcPro',
              alternateName: [
                'The Calc Pro',
                'thecalcpro.com',
                'Calc Solver Pro',
                'Solve Calc Pro',
                'CalcPro',
                'Calc Pro',
                'Calculator Pro Online',
              ],
              url: 'https://thecalcpro.com',
            },
            {
              '@type': 'Organization',
              '@id': 'https://thecalcpro.com/#organization',
              name: 'TheCalcPro',
              url: 'https://thecalcpro.com',
              logo: {
                '@type': 'ImageObject',
                url: 'https://thecalcpro.com/icons/icon-512.png',
                width: 512,
                height: 512,
              },
              sameAs: [
                'https://github.com/raojee/thecalcpro',
                'https://www.facebook.com/profile.php?id=61590309694532',
                'https://www.youtube.com/@Thecalcpro',
                'https://thecalcpro.blogspot.com',
                'https://www.producthunt.com/products/thecalcpro',
                'https://launchstag.com/p/thecalcpro',
                'https://fazier.com/launches/thecalcpro.com',
                'https://chromewebstore.google.com/detail/thecalcpro-%E2%80%94-scientific-c/lalcepeafpnlelofnailmgihkpjpgljb',
              ],
            },
            {
              '@type': 'WebApplication',
              name: 'TheCalcPro',
              url: 'https://thecalcpro.com',
              image: 'https://thecalcpro.com/og-image.jpg',
              description: 'Free all-in-one math solving platform with step-by-step solutions.',
              applicationCategory: 'EducationApplication',
              operatingSystem: 'Web',
              datePublished: '2026-01-15',
              dateModified: '2026-12-08',
              author: { '@id': 'https://thecalcpro.com/#organization' },
              publisher: { '@id': 'https://thecalcpro.com/#organization' },
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            },
          ],
        }),
      },
    ],
  })},
  shellComponent: RootDocument,
  component: AppLayout,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />

        {/* Google Analytics (gtag.js) — G-ZQY8M8V2BM */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-ZQY8M8V2BM"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-ZQY8M8V2BM');
            `,
          }}
        />

        {/* Ahrefs Web Analytics */}
        <script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="SRTn2J8jrRq204RGYkFtTw"
          async
        />

        {/* Crazy Egg Tracking Script */}
        <script
          type="text/javascript"
          src="//script.crazyegg.com/pages/scripts/0134/0893.js"
          async
        />

        {/* ── Non-blocking async font loading (eliminates render-block on 4G) ── */}
        <link
          rel="preload"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          as="style"
        />
        <link
          rel="preload"
          href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css"
          as="style"
        />

        {/* Async stylesheet swap: preload fires onload to flip rel to stylesheet */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = localStorage.getItem('calcpro-theme') || 'dark';
                document.documentElement.setAttribute('data-theme', theme);
              })();

              (function() {
                function loadCSS(href) {
                  var l = document.createElement('link');
                  l.rel = 'stylesheet';
                  l.href = href;
                  document.head.appendChild(l);
                }
                if (requestIdleCallback) {
                  requestIdleCallback(function() {
                    loadCSS('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
                    loadCSS('https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css');
                  });
                } else {
                  window.addEventListener('load', function() {
                    loadCSS('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
                    loadCSS('https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css');
                  });
                }
              })();

              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').catch(console.error);
                });
              }
            `,
          }}
        />

        {/* No-JS fallback: load stylesheets synchronously if JS is disabled */}
        <noscript>
          <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" />
          <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
        </noscript>
      </head>
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>

        {/* Adsterra Social Bar / Global Script */}
        {ADS_CONFIG.isBannerAdEnabled && (
          <script
            data-cfasync="false"
            src={ADS_CONFIG.socialBarScript}
          />
        )}

        <Scripts />
      </body>
    </html>
  )
}
