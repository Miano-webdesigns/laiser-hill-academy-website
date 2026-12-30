import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="content-footer">
      <div className="wide">
        <span>© 2026 Laiser Hill Academy</span>
        <nav className="footer-links" aria-label="Footer">
          <Link href="/">Home</Link>
          <Link href="/calendar">School Calendar</Link>
          <Link href="/policies">School Policies</Link>
        </nav>
      </div>
    </footer>
  )
}
