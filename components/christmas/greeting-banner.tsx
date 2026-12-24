'use client'

import { useEffect, useState } from 'react'
import { Star, X } from 'lucide-react'

const DISMISSED_KEY = 'laiser-hill-christmas-greeting-dismissed'

export default function GreetingBanner() {
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(DISMISSED_KEY) === '1') setDismissed(true)
    } catch {
      // Session storage can be unavailable in privacy-restricted browsers.
    }
  }, [])

  function dismiss() {
    setDismissed(true)
    try {
      window.sessionStorage.setItem(DISMISSED_KEY, '1')
    } catch {
      // Dismissal still works for this page view when storage is unavailable.
    }
  }

  if (dismissed) return null

  return (
    <aside className="xmas-banner" data-christmas aria-label="Holiday greeting">
      <div className="xmas-banner-inner">
        <Star className="xmas-banner-star" size={14} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
        <p>Merry Christmas &amp; a Happy New Year 2027 from Laiser Hill Academy — To Greater Heights</p>
        <Star className="xmas-banner-star xmas-banner-star--end" size={14} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
        <button type="button" className="xmas-banner-close" onClick={dismiss} aria-label="Dismiss holiday greeting">
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </aside>
  )
}
