import policyData from '@/data/policies.json'

export type PolicyStatus = 'published' | 'coming-soon'

export type PolicySection = {
  heading: string
  body: string
}

export type PolicyNavLink = {
  href: string
  label: string
}

export type Policy = {
  slug: string
  title: string
  summary: string
  status: PolicyStatus
  updated?: string
  updatedLabel?: string
  pdf?: string
  acknowledgement: boolean
  keyPoints: string[]
  sections?: PolicySection[]
}

function normalizePolicy(entry: Partial<Policy>): Policy | null {
  if (!entry.slug || !entry.title) return null

  return {
    slug: String(entry.slug).trim(),
    title: String(entry.title).trim(),
    summary: String(entry.summary ?? '').trim(),
    // Unknown statuses fall back to coming-soon so they stay out of the index.
    status: entry.status === 'published' ? 'published' : 'coming-soon',
    acknowledgement: entry.acknowledgement === true,
    keyPoints: Array.isArray(entry.keyPoints)
      ? entry.keyPoints.map((point) => String(point).trim()).filter(Boolean)
      : [],
    ...(entry.updated ? { updated: String(entry.updated) } : {}),
    ...(entry.updatedLabel ? { updatedLabel: String(entry.updatedLabel) } : {}),
    ...(entry.pdf ? { pdf: String(entry.pdf) } : {}),
    ...(Array.isArray(entry.sections)
      ? { sections: entry.sections.map((section) => ({ heading: String(section.heading), body: String(section.body) })) }
      : {}),
  }
}

export function getPolicies(): Policy[] {
  return (policyData as Array<Partial<Policy>>)
    .map(normalizePolicy)
    .filter((policy): policy is Policy => policy !== null)
}

export function getPolicyBySlug(slug: string): Policy | undefined {
  return getPolicies().find((policy) => policy.slug === slug)
}

export function getPublishedPolicyPaths(): string[] {
  return getPolicies()
    .filter((policy) => policy.status === 'published')
    .map((policy) => `/policies/${policy.slug}`)
}

export function getPolicyNavLinks(): PolicyNavLink[] {
  return [
    { href: '/policies', label: 'All policies' },
    ...getPolicies().map((policy) => ({ href: `/policies/${policy.slug}`, label: policy.title })),
  ]
}

export function formatPolicyUpdated(value?: string): string | null {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(date)
}

export function getPolicyUpdatedLabel(policy: Policy): string | null {
  return policy.updatedLabel ?? formatPolicyUpdated(policy.updated)
}

export function getPolicyStatusLabel(policy: Policy): string {
  if (policy.status !== 'published') return 'Coming soon'
  const updated = getPolicyUpdatedLabel(policy)
  return updated ? `Updated ${updated}` : 'Published'
}
