import type { ReactNode } from 'react'
import type { PolicySection } from '@/lib/policies'

function renderInline(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g)

  return tokens.filter(Boolean).map((token, index) => {
    const bold = token.match(/^\*\*([^*]+)\*\*$/)
    if (bold) return <strong key={index}>{bold[1]}</strong>

    const italic = token.match(/^\*([^*]+)\*$/)
    if (italic) return <em key={index}>{italic[1]}</em>

    const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const [, label, href] = link
      const isSafeHref = /^(https?:\/\/|mailto:|tel:|\/)/i.test(href)
      if (!isSafeHref) return label
      const isExternal = /^https?:\/\//i.test(href)
      return (
        <a key={index} href={href} {...(isExternal ? { target: '_blank', rel: 'noreferrer' } : {})}>
          {label}
        </a>
      )
    }

    return token
  })
}

function renderBlocks(body: string): ReactNode[] {
  return body
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block, blockIndex) => {
      const lines = block.split('\n').map((line) => line.trim()).filter(Boolean)

      if (lines.every((line) => /^[-*]\s+/.test(line))) {
        return (
          <ul key={blockIndex}>
            {lines.map((line, index) => (
              <li key={index}>{renderInline(line.replace(/^[-*]\s+/, ''))}</li>
            ))}
          </ul>
        )
      }

      if (lines.every((line) => /^\d+\.\s+/.test(line))) {
        return (
          <ol key={blockIndex}>
            {lines.map((line, index) => (
              <li key={index}>{renderInline(line.replace(/^\d+\.\s+/, ''))}</li>
            ))}
          </ol>
        )
      }

      return <p key={blockIndex}>{renderInline(lines.join(' '))}</p>
    })
}

export function PolicySections({ sections }: { sections: PolicySection[] }) {
  return (
    <div className="policy-body">
      {sections.map((section, index) => (
        <section className="policy-body-section" key={`${section.heading}-${index}`}>
          <h2>{section.heading}</h2>
          {renderBlocks(section.body)}
        </section>
      ))}
    </div>
  )
}
