import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import ServiceAreasSection from '@/components/ServiceAreasSection'
import { getMdxJsonLd } from '@/lib/manifest'
import ContactFormSection from '@/components/ContactFormSection'
import CommunityGivingSection from '@/components/CommunityGivingSection'
import DesignApproachSection from '@/components/DesignApproachSection'
import AboutHero from '@/components/AboutHero'
import { SITE_URL } from '@/lib/siteUrl'
import { V } from '@/components/preview/CopyVersion'

export const metadata: Metadata = {
  alternates: { canonical: '/about-us' },
  title: 'About Us | Sunrise Landscape',
  description: "Family owned since 1986 and based in Sterling, Sunrise Landscape designs, builds and maintains landscapes across 15+ Northern Virginia communities.",
  openGraph: {
    title: 'About Us | Sunrise Landscape',
    description: "Learn about Sunrise Landscape, Northern Virginia's trusted landscape experts since 1986. Serving 15+ communities with excellence and integrity.",
    type: 'website',
    images: [{ url: `${SITE_URL}/media/og/sunrise-landscape-og.png`, width: 1200, height: 630 }],
  },
  twitter: {
    title: 'About Us | Sunrise Landscape',
    description: "Learn about Sunrise Landscape, Northern Virginia's trusted landscape experts since 1986. Serving 15+ communities with excellence and integrity.",
    card: 'summary_large_image',
    images: [`${SITE_URL}/media/og/sunrise-landscape-og.png`],
  },
}

export default function AboutPage() {
  const jsonLd = getMdxJsonLd('pages/about-us/index.mdx')

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* ── HERO ── */}
      <AboutHero />

      {/* Restored from the pre-migration page (frozen contract H2 + body copy) */}
      <section className="py-16 lg:py-24 px-5 lg:px-8 bg-white">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <h2 className="text-4xl lg:text-5xl font-bold text-green leading-tight">
            Professional Landscape Design Since 1986
          </h2>
          <div className="space-y-4 text-lg leading-relaxed text-black/70">
            <V
              c={<>
                <p>
                  Sunrise started in 1986 with a truck, a small crew, and a simple standard: build
                  landscapes we would want in our own yards. Four decades later the crews are
                  bigger and the projects run from quarter acre townhome lots to multi acre estates,
                  but the standard has not moved.
                </p>
                <p>
                  Today the company designs, builds, and maintains landscapes across more than fifteen
                  Northern Virginia communities from our home base in Sterling. Design, hardscape,
                  planting, lighting, drainage, and year round maintenance all run under one roof,
                  which means the person who drew your plan and the crew that builds it answer to the
                  same name on the truck.
                </p>
              </>}
              n={<>
                <p>
                  Our President, Mike Flickinger, puts it this way: most people see their landscape at
                  the start and end of the day, on the way out in the morning and on the way back at
                  night. If what you see is the soggy corner still on your to-do list, it follows you into
                  the day. If it’s a landscape you’re proud of, or the patio where you’ll sit with a glass
                  of wine after a long day, the day starts and ends differently. That second view is what
                  we work for.
                </p>
                <p>
                  Sunrise started in 1986 with a truck, a small crew, and a simple standard: build
                  landscapes we would want in our own yards. The crews are bigger now, and the work runs
                  from townhome lots and multi-acre estates to office properties and HOA common areas,
                  but the standard hasn’t moved.
                </p>
                <p>
                  Today we design, build, and maintain landscapes across more than fifteen Northern
                  Virginia communities from our home base in Sterling. Patios and walls, planting,
                  lighting, drainage, and year-round maintenance all run through one company, and our
                  own crews do the work. When something needs attention after the job, you call the same
                  company that built it.
                </p>
              </>}
            />
          </div>
        </div>
      </section>

      {/* ── PROFESSIONAL HEADING + DESIGN APPROACH ── */}
      <DesignApproachSection />

      {/* ── COMMUNITY SERVICE ── */}
      <CommunityGivingSection />

      {/* ── SERVICE AREA BAR ── */}
      <ServiceAreasSection />


      {/* ── CONTACT FORM ── */}
      <ContactFormSection />
    </>
  )
}
