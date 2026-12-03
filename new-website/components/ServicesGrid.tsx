'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { V } from '@/components/preview/CopyVersion'
import { cdnToLocal } from '@/lib/mediaUrl'
import { loadGsap } from '@/lib/loadGsap'

const DEEP = '#101f16'
const PANEL = '#162b1e'

const ArrowIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)

const NavArrowIcon = ({ direction }: { direction: 'left' | 'right' }) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
    {direction === 'right' ? <path d="M4 10h12M12 5l5 5-5 5" /> : <path d="M16 10H4M8 5l-5 5 5 5" />}
  </svg>
)

const SERVICES = [
  {
    heading: 'Commercial Landscaping',
    body: 'Transform your commercial property into a distinctive destination that welcomes, impresses, and adds value to your business investment. From corporate campuses to vibrant community spaces, we bring our signature blend of artistic vision and professional excellence to every commercial project.',
    bodyNew: "We maintain office properties, retail centers, places of religion, and HOA common areas across Loudoun, Fairfax, and Prince William counties. We walk the property with you to understand which areas need attention and how often they need care.",
    headingNew: 'Commercial Landscaping',
    img: cdnToLocal('/media/6808afe22b48076cc8e63cef/682313a1105c47482807f99e_commercial-signature-img (1).webp'),
    alt: 'Commercial landscape maintenance in Northern Virginia',
    href: '/commercial-landscape-maintenance-virginia',
  },
  {
    heading: 'Hardscape Design Services',
    body: 'Our hardscapes are designed to be visually stunning and functional, and built to last a lifetime.',
    bodyNew: "We design and build patios, walkways, retaining walls, steps, and fire features. We’ll walk the property with you and talk through the details, from the path you take to the back door to how much room you’d like around the patio table.",
    headingNew: 'Patios & Hardscaping',
    img: cdnToLocal('/media/6808afe22b48076cc8e63cef/6889b8bb276774b7c21ff399_Katie Bird Pool 5.jpg'),
    alt: 'Hardscape patio and stonework installation in Northern Virginia',
    href: '/hardscape-northern-virginia',
  },
  {
    heading: 'Landscape Maintenance Services',
    body: 'Transform your outdoor space into a living masterpiece that evolves beautifully through every season. Our curated maintenance packages ensure your landscape receives precisely what it needs, when it needs it.',
    bodyNew: "Your property’s needs change with the seasons. From feeding the lawn to tending the beds and clearing fall leaves, we handle the upkeep so you can spend more time enjoying your yard.",
    headingNew: 'Landscape Maintenance Services',
    img: cdnToLocal('/media/6808afe22b48076cc8e63cef/6822f6271cbe1867ff2caf42_MP-header-img-1 (1).webp'),
    alt: 'Year-round landscape maintenance services in Northern Virginia',
    href: '/landscape-maintenance-northern-virginia',
  },
  {
    heading: 'Landscape Lighting Design',
    body: 'Transform your property into an enchanting evening retreat with artfully designed landscape lighting.',
    bodyNew: "We plan outdoor lighting around the way you use your yard after dark. Along the walk to your front door, we plan the light position so guests can see their way without glare. To bring out the texture of a stone wall, we choose the beam angle, brightness, and warmth of the light to suit the stone.",
    headingNew: 'Outdoor Lighting',
    img: cdnToLocal('/media/6808afe22b48076cc8e63cef/680f2d0d1148d166273a6347_design-1.webp'),
    alt: 'Professional landscape lighting design for outdoor spaces',
    href: '/landscape-lighting-northern-virginia',
  },
  {
    heading: 'Ponds & Water Features',
    body: 'Transform your outdoor sanctuary with the timeless allure of moving water. From meditative koi ponds to dramatic waterfalls, we craft water features that engage all the senses and create year-round interest in your landscape.',
    bodyNew: "We design and build ponds, waterfalls, and fountains that bring the sound of moving water to the places people gather, from backyard patios to shared courtyards.",
    headingNew: 'Water Features',
    img: cdnToLocal('/media/6808afe22b48076cc8e63cef/682321dd71e368222af56712_pw-header-img-1 (1).webp'),
    alt: 'Custom pond and water feature installation in Northern Virginia',
    href: '/water-features-northern-virginia',
  },
  {
    heading: 'Drainage & Erosion Control',
    body: 'Where art meets engineering, we transform water challenges into opportunities for landscape enhancement. Our expertise ensures your property remains beautiful and structurally sound through every season.',
    bodyNew: "Maybe one corner of your lawn stays soggy for days after a storm, or you keep finding mulch washed across the walkway. We look at how water moves through your yard and recommend ways to guide it away from trouble spots so your lawn can dry out and your mulch stays in the beds.",
    headingNew: 'Drainage & Erosion Control',
    img: cdnToLocal('/media/6808afe22b48076cc8e63cef/68247d8f31ffd45cf0a28ba9_dec-header-img-2 (1).webp'),
    alt: 'Drainage solution and erosion control landscaping in Northern Virginia',
    href: '/drainage-solutions-northern-virginia',
  },
]

const TOTAL_CARDS = SERVICES.length + 1 // + the "Have a project in mind?" CTA card

export default function ServicesGrid() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const [mobileIndex, setMobileIndex] = useState(0)

  // Mobile carousel arrows — track which card is centered via IntersectionObserver
  // (native scroll-snap drives the actual scrolling; this just mirrors position).
  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const observer = new IntersectionObserver(
      (entries) => {
        const mostVisible = entries.reduce((best, entry) =>
          entry.intersectionRatio > (best?.intersectionRatio ?? 0) ? entry : best
        , entries[0])
        if (mostVisible && mostVisible.intersectionRatio > 0) {
          const idx = cardRefs.current.findIndex((el) => el === mostVisible.target)
          if (idx !== -1) setMobileIndex(idx)
        }
      },
      { root: viewport, threshold: [0.5, 0.75, 0.95] }
    )

    cardRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const scrollToCard = (index: number) => {
    cardRefs.current[index]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }

  useEffect(() => {
    const wrapper = wrapperRef.current
    const section = sectionRef.current
    if (!wrapper || !section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let cancelled = false
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let ctx: any = null
    let refreshTimer: ReturnType<typeof setTimeout> | null = null

    loadGsap()
      .then(gsap => {
        if (cancelled) return
        const ScrollTrigger = window.ScrollTrigger

        ctx = gsap.context(() => {
          /* Generic reveals */
          ;(gsap.utils.toArray('[data-sg-reveal]') as HTMLElement[]).forEach(el => {
            gsap.fromTo(
              el,
              { y: 44, opacity: 0 },
              {
                y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
                scrollTrigger: { trigger: el, start: 'top 86%', once: true },
              }
            )
          })

          /* CSS-sticky horizontal gallery — desktop only.
             We do NOT use pin:true so GSAP never re-parents the section
             element, which would cause React removeChild errors on unmount. */
          const mm = gsap.matchMedia()
          mm.add('(min-width: 1024px)', () => {
            const track = section.querySelector<HTMLElement>('[data-sg-track]')
            const viewport = section.querySelector<HTMLElement>('[data-sg-viewport]')
            if (!track || !viewport) return

            const getDistance = () => track.scrollWidth - viewport.clientWidth
            // Hold at the first card for this many extra px of scroll once the
            // section is fully pinned, before the horizontal drag starts —
            // otherwise scroll momentum yanks card 1 away before it can be read.
            const HOLD_PX = 500
            // The site header (nav row) is fixed at the very top of the
            // viewport, so a sticky top of 0 would pin the section underneath
            // it — hiding the title behind the nav. Offset by the header's
            // real height so the title stays fully visible once stuck.
            const NAV_HEIGHT = 80

            /* Make the section sticky via JS so mobile is unaffected */
            section.style.position = 'sticky'
            section.style.top = `${NAV_HEIGHT}px`
            section.style.height = `calc(100vh - ${NAV_HEIGHT}px)`

            /* Give the wrapper enough height to create scroll space */
            const updateWrapperHeight = () => {
              wrapper.style.height = `${window.innerHeight - NAV_HEIGHT + HOLD_PX + getDistance()}px`
            }
            updateWrapperHeight()
            window.addEventListener('resize', updateWrapperHeight)

            /* Translate track based on wrapper's scroll progress.
               A no-op tween first "spends" HOLD_PX of scroll doing nothing,
               so the section is fully settled at 100vh before card 1 moves. */
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: wrapper,
                start: 'top top',
                end: () => `+=${HOLD_PX + getDistance()}`,
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            })
            tl.to(track, { x: 0, duration: HOLD_PX })
            tl.to(track, { x: () => -getDistance(), ease: 'none', duration: () => getDistance() })

            const refresh = () => (ScrollTrigger as { refresh: () => void } | undefined)?.refresh?.()
            refreshTimer = setTimeout(refresh, 300)

            return () => {
              window.removeEventListener('resize', updateWrapperHeight)
              wrapper.style.height = ''
              section.style.position = ''
              section.style.top = ''
              section.style.height = ''
            }
          })
        }, section)
      })
      .catch(() => { /* GSAP unavailable — stays static */ })

    return () => {
      cancelled = true
      if (refreshTimer) clearTimeout(refreshTimer)
      try { ctx?.revert() } catch (_) { /* ignore */ }
    }
  }, [])

  return (
    <div ref={wrapperRef}>
      <section ref={sectionRef} className="relative overflow-hidden flex flex-col min-h-dvh lg:min-h-0" style={{ background: DEEP }}>
        {/* Header */}
        <div className="flex-shrink-0 max-w-screen-xl mx-auto px-5 lg:px-8 pt-14 pb-4 lg:pb-8 text-center">
          <h2 data-sg-reveal className="text-cream" style={{ fontSize: 'clamp(2rem, 4.5vw, 4.2rem)', lineHeight: 1.05 }}>
            <V c={'Where Vision ‍ meets craftsmanship.'} n="Landscaping services, from installation to year-round care" />
          </h2>
        </div>

        {/* Scroll track — viewport is itself a flex row so track stretches to
            fill it natively (align-items:stretch); a plain `h-full` on track
            would resolve to 0 here since percentage heights don't reliably
            cascade through an overflow-x-auto ancestor. */}
        <div ref={viewportRef} data-sg-viewport className="va-scroll-x overflow-x-auto lg:overflow-hidden pb-10 pt-5 flex-1 min-h-0 lg:flex-none flex">
          <div data-sg-track className="flex flex-shrink-0 w-max gap-5 lg:gap-8 px-5 lg:px-8 items-stretch">
            {SERVICES.map((svc, i) => (
              <Link
                key={svc.heading}
                ref={(el) => { cardRefs.current[i] = el }}
                href={svc.href}
                className="va-snap group relative flex-shrink-0 block overflow-hidden lg:h-[400px]"
                style={{ width: 'min(82vw, 420px)', background: PANEL, borderRadius: '20px' }}
              >
                <Image src={svc.img} alt={svc.alt} fill className="object-cover" sizes="(min-width: 1024px) 420px, 82vw" loading="lazy" />
                <div
                  /* Mobile has no hover, so the description would never open. The
                     centred card (tracked by the same observer that drives the
                     arrows) shows its full body; swiping to another card collapses
                     it again. Desktop keeps the original hover-to-open behaviour —
                     the lg: rules re-assert the collapsed default at ≥1024px. */
                  className={`absolute inset-x-0 bottom-0 px-6 pb-5 pt-3 lg:px-7 lg:pb-6 transition-transform duration-500 ease-out ${
                    i === mobileIndex ? 'translate-y-0' : 'translate-y-[calc(100%-9.5rem)]'
                  } lg:translate-y-[calc(100%-9.5rem)] lg:group-hover:translate-y-0`}
                  style={{
                    background: 'linear-gradient(to top, rgba(16,31,22,1) 0%, rgba(16,31,22,0.98) 55%, rgba(16,31,22,0.9) 78%, rgba(16,31,22,0.55) 92%, transparent 100%)',
                  }}
                >
                  <h3
                    className="text-cream mb-2 !font-sans !font-normal !not-italic"
                    style={{ fontSize: '2rem', lineHeight: 1.15 }}
                  >
                    <V c={svc.heading} n={svc.headingNew} />
                  </h3>
                  <p className="text-cream/90 leading-relaxed"><V c={svc.body} n={svc.bodyNew} /></p>
                </div>
              </Link>
            ))}

            {/* End CTA card */}
            <Link
              ref={(el) => { cardRefs.current[SERVICES.length] = el }}
              href="/contact#form"
              className="va-snap relative flex-shrink-0 flex flex-col items-center justify-center text-center p-10 group"
              style={{ width: 'min(82vw, 420px)', background: '#e7e6d2', borderRadius: '20px' }}
            >
              <span className="font-display text-green block mb-4" style={{ fontSize: '2.2rem', lineHeight: 1.1 }}>
                Have a project in mind?
              </span>
              <span className="section-label text-green inline-flex items-center gap-2 group-hover:gap-3 transition-all duration-200">
                Start Free Consultation <ArrowIcon />
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile carousel arrows — right-only on the first card, both once you've
            moved past it, right hides again on the last card. */}
        <div className="flex-shrink-0 lg:hidden flex items-center justify-center gap-4 pb-10 pt-1">
          {mobileIndex > 0 && (
            <button
              type="button"
              onClick={() => scrollToCard(mobileIndex - 1)}
              aria-label="Previous service"
              className="w-11 h-11 flex items-center justify-center text-cream border border-cream/25 hover:border-orange hover:text-orange transition-colors active:scale-95"
              style={{ borderRadius: '50%' }}
            >
              <NavArrowIcon direction="left" />
            </button>
          )}
          {mobileIndex < TOTAL_CARDS - 1 && (
            <button
              type="button"
              onClick={() => scrollToCard(mobileIndex + 1)}
              aria-label="Next service"
              className="w-11 h-11 flex items-center justify-center text-cream border border-cream/25 hover:border-orange hover:text-orange transition-colors active:scale-95"
              style={{ borderRadius: '50%' }}
            >
              <NavArrowIcon direction="right" />
            </button>
          )}
        </div>

        {/* Scroll hint — desktop only; this is where vertical scroll drives horizontal
            card movement, which isn't an obvious interaction without a nudge. */}
        <div className="hidden lg:flex items-center justify-center gap-2 pb-8 text-orange">
          <span className="text-shimmer text-xs font-ui font-bold tracking-[0.15em] uppercase">Keep scrolling to browse all services</span>
          <svg
            width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="animate-bounce"
          >
            <path d="M8 3v10M3.5 9L8 13.5 12.5 9" />
          </svg>
        </div>
      </section>
    </div>
  )
}
