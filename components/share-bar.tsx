'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Mail, MessageCircle, Share2 } from 'lucide-react'

export function ShareBar({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false)
  const [canNativeShare, setCanNativeShare] = useState(false)
  const resetTimer = useRef<number | null>(null)

  useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function')
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current)
    }
  }, [])

  const copyLink = async () => {
    let success = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url)
        success = true
      }
    } catch {
      success = false
    }

    if (!success) {
      const textarea = document.createElement('textarea')
      textarea.value = url
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      try {
        success = document.execCommand('copy')
      } catch {
        success = false
      }
      document.body.removeChild(textarea)
    }

    if (!success) return
    setCopied(true)
    if (resetTimer.current) window.clearTimeout(resetTimer.current)
    resetTimer.current = window.setTimeout(() => setCopied(false), 2200)
  }

  const shareNative = () => {
    navigator.share({ title, url }).catch(() => {})
  }

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`
  const emailUrl = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${title}\n${url}`)}`

  return (
    <div className="share-bar" role="group" aria-label="Share this page">
      <p className="share-bar-label">Share</p>
      <button type="button" className={copied ? 'share-button share-button--copied' : 'share-button'} onClick={copyLink}>
        {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        <span aria-live="polite">{copied ? 'Link copied' : 'Copy link'}</span>
      </button>
      <a className="share-button share-button--whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
        <MessageCircle size={16} aria-hidden="true" />
        Share on WhatsApp
      </a>
      <a className="share-button" href={emailUrl}>
        <Mail size={16} aria-hidden="true" />
        Email
      </a>
      {canNativeShare && (
        <button type="button" className="share-button share-button--native" onClick={shareNative}>
          <Share2 size={16} aria-hidden="true" />
          Share
        </button>
      )}
    </div>
  )
}
