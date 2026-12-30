import { statSync } from 'node:fs'
import path from 'node:path'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Download, ExternalLink, FileText, Info } from 'lucide-react'
import { BreadcrumbJsonLd } from '@/components/breadcrumb-json-ld'
import { ShareBar } from '@/components/share-bar'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getPolicies, getPolicyBySlug, getPolicyStatusLabel } from '@/lib/policies'
import { createPageMetadata, SITE_URL } from '@/lib/site'
import '@/components/calendar-policies.css'

export const dynamicParams = false

function getPdfSizeKb(pdfPath: string): number | null {
  try {
    const filePath = path.join(process.cwd(), 'public', pdfPath.replace(/^\/+/, ''))
    return Math.round(statSync(filePath).size / 1024)
  } catch {
    return null
  }
}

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
  const hasKeyPoints = policy.keyPoints.length > 0
  const hasDownload = isPublished && Boolean(policy.pdf)
  const pdfSizeKb = policy.pdf ? getPdfSizeKb(policy.pdf) : null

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
          <p className="policy-status-row">
            <span className={badgeClass}>{getPolicyStatusLabel(policy)}</span>
          </p>
          <p className="policy-summary">{policy.summary}</p>

          {isPublished && hasKeyPoints ? (
            <div className="policy-keypoints">
              <h2>Key points</h2>
              <ul>
                {policy.keyPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {hasDownload && policy.pdf ? (
            <div className="policy-download-card">
              <span className="policy-download-icon" aria-hidden="true">
                <FileText size={28} />
                <span>PDF</span>
              </span>
              <div className="policy-download-body">
                <p className="policy-download-title">
                  Download the full {policy.title}
                  {pdfSizeKb ? ` (PDF, ${pdfSizeKb} KB)` : ' (PDF)'}
                </p>
                <div className="policy-download-actions">
                  <a className="info-button info-button--primary" href={policy.pdf} download>
                    <Download size={16} aria-hidden="true" />
                    Download PDF
                  </a>
                  <a className="info-button" href={policy.pdf} target="_blank" rel="noreferrer">
                    <ExternalLink size={16} aria-hidden="true" />
                    View PDF
                  </a>
                </div>
              </div>
            </div>
          ) : null}

          {isPublished && policy.acknowledgement ? (
            <p className="policy-ack-note">
              <Info size={18} aria-hidden="true" />
              <span>
                Parents and students: please print, sign and return the acknowledgement page at the end of the document
                when reporting to school.
              </span>
            </p>
          ) : null}

          {!isPublished || (!hasDownload && !hasKeyPoints) ? (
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
