import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Download, ExternalLink } from 'lucide-react'
import { BreadcrumbJsonLd } from '@/components/breadcrumb-json-ld'
import { PolicySections } from '@/components/policy-body'
import { ShareBar } from '@/components/share-bar'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getPolicies, getPolicyBySlug, getPolicyStatusLabel } from '@/lib/policies'
import { createPageMetadata, SITE_URL } from '@/lib/site'
import '@/components/calendar-policies.css'

export const dynamicParams = false

export function generateStaticParams() {
  return getPolicies().map((policy) => ({ slug: policy.slug }))
}

type PolicyPageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PolicyPageProps): Promise<Metadata> {
  const { slug } = await params
  const policy = getPolicyBySlug(slug)
  if (!policy) return {}

  const metadata = createPageMetadata({
    path: `/policies/${policy.slug}`,
    title: policy.title,
    description: policy.summary,
  })

  if (policy.status === 'coming-soon') {
    return { ...metadata, robots: { index: false, follow: true } }
  }

  return metadata
}

export default async function PolicyPage({ params }: PolicyPageProps) {
  const { slug } = await params
  const policy = getPolicyBySlug(slug)
  if (!policy) notFound()

  const isPublished = policy.status === 'published'
  const canonicalUrl = `${SITE_URL}/policies/${policy.slug}`
  const badgeClass = isPublished ? 'policy-badge policy-badge--published' : 'policy-badge policy-badge--soon'
  const hasSections = Boolean(policy.sections && policy.sections.length > 0)

  return (
    <main className="content-page policies-page">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', path: '/' },
          { name: 'School Policies', path: '/policies' },
          { name: policy.title, path: `/policies/${policy.slug}` },
        ]}
      />
      <SiteHeader />
      <div className="content-backbar">
        <div className="wide policy-breadcrumb-row">
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <ol>
              <li>
                <Link href="/">Home</Link>
                <span className="breadcrumb-sep" aria-hidden="true">›</span>
              </li>
              <li>
                <Link href="/policies">School Policies</Link>
                <span className="breadcrumb-sep" aria-hidden="true">›</span>
              </li>
              <li>
                <span aria-current="page">{policy.title}</span>
              </li>
            </ol>
          </nav>
        </div>
      </div>
      <section className="content-hero">
        <div className="wide">
          <span className="kicker purple">School Policies</span>
          <h1>{policy.title}</h1>
          <div className="content-hero-rule" />
        </div>
      </section>
      <section className="policy-section">
        <div className="wide">
          <p className="policy-summary">{policy.summary}</p>
          <p className="policy-status-row">
            <span className={badgeClass}>{getPolicyStatusLabel(policy)}</span>
          </p>

          {isPublished && hasSections && policy.sections ? <PolicySections sections={policy.sections} /> : null}

          {isPublished && policy.pdf ? (
            <div className="policy-pdf">
              <div className="policy-pdf-actions">
                <a className="info-button info-button--primary" href={policy.pdf} download>
                  <Download size={16} aria-hidden="true" />
                  Download PDF
                </a>
                <a className="info-button" href={policy.pdf} target="_blank" rel="noreferrer">
                  <ExternalLink size={16} aria-hidden="true" />
                  Open in new tab
                </a>
              </div>
              <iframe className="policy-pdf-frame" src={policy.pdf} title={`${policy.title} (PDF)`} />
            </div>
          ) : null}

          {!isPublished || (!hasSections && !policy.pdf) ? (
            <div className="policy-notice">
              <p>
                This policy is being finalised and will be published here. For enquiries contact the school office:{' '}
                <a href="tel:+254734323218">+254 734 323 218</a> ·{' '}
                <a href="mailto:admin@laiserhillacademy.education">admin@laiserhillacademy.education</a>
              </p>
            </div>
          ) : null}

          <ShareBar title={policy.title} url={canonicalUrl} />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
