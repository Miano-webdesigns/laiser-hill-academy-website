'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { SchoolNavLinks } from '@/components/school-nav'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <div className="utility full-nav-utility">
        <div className="wide">
          <span>Learn with purpose. Lead with character.</span>
          <span>Ongata Rongai · Nairobi, Kenya</span>
        </div>
      </div>
      <header className="main-header content-main-header full-nav-header">
        <div className="wide header-inner">
          <Link href="/" className="brand" onClick={close}>
            <img className="crest-image" src="/images/lh/lha-logo.png" alt="Laiser Hill Academy crest" />
            <span>
              <b>Laiser Hill Academy</b>
              <em>To greater heights</em>
            </span>
          </Link>
          <button className="mobile-toggle" type="button" onClick={() => setOpen((current) => !current)} aria-label="Toggle navigation" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
          <nav className={open ? 'nav open' : 'nav'} aria-label="Primary navigation">
            <SchoolNavLinks onNavigate={close} />
          </nav>
        </div>
      </header>
    </>
  )
}
