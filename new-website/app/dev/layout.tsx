import type { Metadata } from 'next'

// Internal pages (/dev/components, /dev/review): never in the sitemap and
// noindexed here so every route under /dev inherits it.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function DevLayout({ children }: { children: React.ReactNode }) {
  return children
}
