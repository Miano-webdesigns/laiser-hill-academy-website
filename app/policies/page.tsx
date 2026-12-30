import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ShareBar } from '@/components/share-bar'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getPolicies, getPolicyStatusLabel } from '@/lib/policies'
import { createPageMetadata, SITE_URL } from '@/lib/site'
import '@/components/calendar-policies.css'

export const metadata: Metadata = createPageMetadata({
  path: '/policies',
  title: 'School Policies',
  description: 'School policies at Laiser Hill Academy, Ongata Rongai: code of conduct, uniform, laptop and device use, and drug and substance abuse policies.',
})

export default function PoliciesPage() {
  const policies = getPolicies()

  return (
    <main className="content-page policies-page">
      <SiteHeader />
      <div className="content-backbar">
        <div className="wide">
          <Link href="/" className="back-link">Back to home <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
      </div>
      <section className="content-hero">
        <div className="wide">
          <span className="kicker purple">Laiser Hill Academy</span>
          <h1>School Policies</h1>
          <div className="content-hero-rule" />
        </div>
      </section>
      <section className="info-section">
        <div className="wide">
          <p className="info-lead">
            Policies that guide learning, conduct and welfare at Laiser Hill Academy. Parents can share a direct link to
            any policy.
          </p>
          <div className="policies-grid">
            {policies.map((policy) => (
              <Link className="policy-card" href={`/policies/${policy.slug}`} key={policy.slug}>
                <span className="policy-card-tags">
                  <span className={policy.status === 'published' ? 'policy-badge policy-badge--published' : 'policy-badge policy-badge--soon'}>
                    {getPolicyStatusLabel(policy)}
                  </span>
                  {policy.status === 'published' && policy.pdf ? <span className="policy-tag">PDF</span> : null}
                </span>
                <h2>{policy.title}</h2>
                <p>{policy.summary}</p>
                <span className="policy-card-link">
                  View policy
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
          <ShareBar title="School Policies | Laiser Hill Academy" url={`${SITE_URL}/policies`} />
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
