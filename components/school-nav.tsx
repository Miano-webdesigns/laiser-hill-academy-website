'use client'

import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { getPolicyNavLinks } from '@/lib/policies'

type NavLink = { href: string; label: string; external?: boolean }

const policyLinks = getPolicyNavLinks()

const academicsLinks: NavLink[] = [
  { href: '/academics/kindergarten', label: 'Kindergarten' },
  { href: '/academics/primary-junior', label: 'Primary & Junior School' },
  { href: '/academics/senior-school', label: 'Senior School' },
  { href: '/academics/international-school', label: 'International School' },
]

const admissionsLinks: NavLink[] = [
  { href: '/admissions', label: 'Admissions' },
  { href: '/admissions/fees', label: 'Fees' },
]

const homeAboutLinks: NavLink[] = [
  { href: '#welcome', label: 'Welcome' },
  { href: '#our-history', label: 'Our History' },
  { href: '#vision-mission', label: 'Vision, Mission & Values' },
  { href: '#school-leadership', label: 'School Leadership' },
  { href: '#gallery', label: 'Our Campus' },
]

const pageAboutLinks: NavLink[] = [
  { href: '/#welcome', label: 'Welcome' },
  { href: '/#our-history', label: 'Our History' },
  { href: '/#vision-mission', label: 'Vision, Mission & Values' },
  { href: '/#leadership', label: 'School Leadership' },
  { href: '/#gallery', label: 'Our Campus' },
]

const portalsLinks: NavLink[] = [
  { href: 'https://lha.mzizi.co.ke/ISIMSLogin.aspx', label: "Student's Portal", external: true },
  { href: 'https://laiserhillacademy.moodlecloud.com/login/index.php', label: 'Online Learning', external: true },
]

function NavDropdown({ label, links, onNavigate }: { label: string; links: NavLink[]; onNavigate?: () => void }) {
  return (
    <div className="nav-dropdown">
      <button type="button">
        {label}
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      <div className="dropdown-menu">
        {links.map((link) =>
          link.external ? (
            <a href={link.href} key={link.href} target="_blank" rel="noreferrer" onClick={onNavigate}>
              {link.label}
            </a>
          ) : (
            <Link href={link.href} key={link.href} onClick={onNavigate}>
              {link.label}
            </Link>
          ),
        )}
      </div>
    </div>
  )
}

export function SchoolNavLinks({ homeSections = false, onNavigate }: { homeSections?: boolean; onNavigate?: () => void }) {
  return (
    <>
      <Link href="/" onClick={onNavigate}>Home</Link>
      <NavDropdown label="About us" links={homeSections ? homeAboutLinks : pageAboutLinks} onNavigate={onNavigate} />
      <NavDropdown label="Academics" links={academicsLinks} onNavigate={onNavigate} />
      <NavDropdown label="Admissions" links={admissionsLinks} onNavigate={onNavigate} />
      <Link href={homeSections ? '#contact' : '/#contact'} onClick={onNavigate}>Contact</Link>
      <Link href="/calendar" onClick={onNavigate}>School Calendar</Link>
      <NavDropdown label="School Policies" links={policyLinks} onNavigate={onNavigate} />
      <NavDropdown label="Portals" links={portalsLinks} onNavigate={onNavigate} />
      <Link className="nav-cta" href="/admissions" onClick={onNavigate}>Enquire now <ArrowRight size={15} /></Link>
    </>
  )
}
