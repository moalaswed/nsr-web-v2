import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      {/* pt-20 keeps content clear of the fixed header. After client navigation
          Next.js scrolls the new page's first element into view; the matching
          scroll margin lands that at the top of the page instead of under the header. */}
      <main className="flex-1 pt-20 [&>*:first-child]:scroll-mt-20">
        {children}
      </main>
      <Footer />
    </div>
  )
}
