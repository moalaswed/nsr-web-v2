import { Link } from '@/i18n/routing'
import type { LegalDocument } from '@/content/types'
import { PageHeader } from '@/components/ui/PageHeader'

// Shared layout for the privacy policy and the terms pages
export function LegalPage({ doc }: { doc: LegalDocument }) {
  const { hero, tocTitle, sections } = doc

  return (
    <div className="space-y-12 pb-24">
      <PageHeader
        label={hero.breadcrumbCurrent}
        title={`${hero.titlePrefix} ${hero.titleHighlight}`}
        description={hero.description}
        meta={
          <>
            <Link href="/" className="hover:text-fg transition-colors duration-150 ease-standard">
              {hero.breadcrumbHome}
            </Link>
            <span>{hero.lastUpdated}</span>
            <span>{hero.statusText}</span>
          </>
        }
      />

      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Table of contents */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <nav className="lg:sticky lg:top-28 space-y-3" aria-label={tocTitle}>
              <h2 className="nsr-mark">{tocTitle}</h2>
              <ul className="border-s border-line">
                {sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="block py-2 ps-4 -ms-px border-s border-transparent text-sm text-fg-2 hover:text-fg hover:border-fg-3 transition-colors duration-150 ease-standard"
                    >
                      {sec.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Sections */}
          <div className="lg:col-span-8 xl:col-span-7 space-y-12">
            {sections.map((section, idx) => (
              <article key={section.id || idx} id={section.id} className="scroll-mt-28 space-y-4">
                <h2 className="text-xl font-semibold text-fg pb-3 border-b border-line">{section.heading}</h2>

                {section.paragraphs?.map((p, pIdx) => (
                  <p key={pIdx} className="text-fg-2 text-base leading-[1.85]">
                    {p}
                  </p>
                ))}

                {section.listItems && section.listItems.length > 0 && (
                  <ul className="space-y-2 ps-5 list-disc marker:text-fg-3">
                    {section.listItems.map((item, itemIdx) => (
                      <li key={itemIdx} className="text-fg-2 text-base leading-[1.85] ps-1">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {section.subsections?.map((sub, subIdx) => (
                  <div key={subIdx} className="pt-2 space-y-2">
                    <h3 className="font-medium text-fg text-base">{sub.heading}</h3>
                    {sub.content?.map((c, cIdx) => (
                      <p key={cIdx} className="text-fg-2 text-base leading-[1.85]">
                        {c}
                      </p>
                    ))}
                  </div>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
