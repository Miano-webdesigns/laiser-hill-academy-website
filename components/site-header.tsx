'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Menu, X } from 'lucide-react'
import { getPolicyNavLinks } from '@/lib/policies'

const aboutLinks = [
  { href: '/#welcome', label: 'Welcome' },
  { href: '/#our-history', label: 'Our History' },
  { href: '/#vision-mission', label: 'Vision, Mission & Values' },
  { href: '/#leadership', label: 'School Leadership' },
  { href: '/#gallery', label: 'Our Campus' },
]

const policyLinks = getPolicyNavLinks()

const academicsLinks = [
  { href: '/academics/kindergarten', label: 'Kindergarten' },
  { href: '/academics/primary-junior', label: 'Primary & Junior School' },
  { href: '/academics/senior-school', label: 'Senior School' },
  { href: '/academics/international-school', label: 'International School' },
]

const admissionsLinks = [
  { href: '/admissions', label: 'Admissions' },
  { href: '/admissions/fees', label: 'Fees' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <div className="utility">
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
            <Link href="/" onClick={close}>Home</Link>
            <div className="nav-dropdown">
              <button type="button">About us</button>
              <div className="dropdown-menu">
                {aboutLinks.map((link) => (
                  <Link href={link.href} key={link.href} onClick={close}>{link.label}</Link>
                ))}
              </div>
            </div>
            <div className="nav-dropdown">
              <button type="button">Academics</button>
              <div className="dropdown-menu">
                {academicsLinks.map((link) => (
                  <Link href={link.href} key={link.href} onClick={close}>{link.label}</Link>
                ))}
              </div>
            </div>
            <div className="nav-dropdown">
              <button type="button">Admissions</button>
              <div className="dropdown-menu">
                {admissionsLinks.map((link) => (
                  <Link href={link.href} key={link.href} onClick={close}>{link.label}</Link>
                ))}
              </div>
            </div>
            <Link href="/#contact" onClick={close}>Contact</Link>
            <Link className="nav-service-link" href="/calendar" onClick={close}>School Calendar</Link>
            <div className="nav-dropdown">
              <button type="button" className="nav-service-link">School Policies</button>
              <div className="dropdown-menu">
                {policyLinks.map((link) => (
                  <Link href={link.href} key={link.href} onClick={close}>{link.label}</Link>
                ))}
              </div>
            </div>
            <a className="nav-service-link" href="https://lha.mzizi.co.ke/ISIMSLogin.aspx" target="_blank" rel="noreferrer">Student&apos;s Portal</a>
            <a className="nav-service-link" href="https://laiserhillacademy.moodlecloud.com/login/index.php" target="_blank" rel="noreferrer">Online Learning</a>
            <Link className="nav-cta" href="/admissions" onClick={close}>Enquire now <ArrowRight size={15} /></Link>
          </nav>
        </div>
      </header>
    </>
  )
}
