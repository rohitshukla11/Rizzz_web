'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import FloatingReels from '../components/FloatingReels'
import './waitlist.css'

interface WaitlistState {
  hasJoined: boolean
  waitlistPosition: number
  referralCode: string
  referralCount: number
}

export default function WaitlistPage() {
  const [inputMode, setInputMode] = useState<'wallet' | 'email'>('wallet')
  const [walletInput, setWalletInput] = useState('')
  const [emailInput, setEmailInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [waitlistState, setWaitlistState] = useState<WaitlistState | null>(null)
  const [counter, setCounter] = useState(2800)
  const [showStickyCTA, setShowStickyCTA] = useState(false)
  const formRef = useRef<HTMLDivElement>(null)

  // Load state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('rizzz_waitlist')
    if (saved) {
      const state = JSON.parse(saved)
      setWaitlistState(state)
      setIsSuccess(state.hasJoined)
      setCounter(state.waitlistPosition - 48) // Start counter below final position
    }
  }, [])

  // Animate counter on mount
  useEffect(() => {
    const target = waitlistState?.waitlistPosition || 2847
    const duration = 500
    const startTime = Date.now()
    const startValue = 2800

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out
      const current = Math.floor(startValue + (target - startValue) * eased)
      setCounter(current)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    animate()
  }, [])

  // Random counter increment with bounce animation
  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prev) => prev + 1)
    }, 8000 + Math.random() * 4000) // 8-12 seconds

    return () => clearInterval(interval)
  }, [])

  // Trigger bounce animation when counter changes
  useEffect(() => {
    const numberEl = document.querySelector('.proof-number')
    if (numberEl) {
      numberEl.classList.add('counter-bounce')
      const timer = setTimeout(() => {
        numberEl.classList.remove('counter-bounce')
      }, 150)
      return () => clearTimeout(timer)
    }
  }, [counter])

  // Sticky CTA visibility
  useEffect(() => {
    const handleScroll = () => {
      if (formRef.current) {
        const formBottom = formRef.current.getBoundingClientRect().bottom
        setShowStickyCTA(formBottom < 0)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const generateReferralCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const input = inputMode === 'wallet' ? walletInput.trim() : emailInput.trim()
    
    // Basic validation
    if (inputMode === 'wallet') {
      if (!input.startsWith('0x') || input.length < 10) {
        // Shake animation
        const inputEl = document.getElementById('wallet-input')
        if (inputEl) {
          inputEl.style.animation = 'shake 0.4s'
          setTimeout(() => {
            inputEl.style.animation = ''
          }, 400)
        }
        return
      }
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(input)) {
        const inputEl = document.getElementById('email-input')
        if (inputEl) {
          inputEl.style.animation = 'shake 0.4s'
          setTimeout(() => {
            inputEl.style.animation = ''
          }, 400)
        }
        return
      }
    }

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const position = waitlistState?.waitlistPosition || Math.floor(Math.random() * 400) + 2800
    const referralCode = waitlistState?.referralCode || generateReferralCode()
    const newState: WaitlistState = {
      hasJoined: true,
      waitlistPosition: position,
      referralCode,
      referralCount: waitlistState?.referralCount || 0,
    }

    localStorage.setItem('rizzz_waitlist', JSON.stringify(newState))
    setWaitlistState(newState)
    setIsLoading(false)
    setIsSuccess(true)
    setCounter(position)
    
    // Trigger confetti
    triggerConfetti()
  }

  const triggerConfetti = () => {
    const button = document.getElementById('join-button')
    if (!button) return

    const rect = button.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    for (let i = 0; i < 20; i++) {
      const confetti = document.createElement('div')
      confetti.className = 'confetti-piece'
      confetti.style.left = `${centerX}px`
      confetti.style.top = `${centerY}px`
      confetti.style.setProperty('--angle', `${Math.random() * 360}deg`)
      confetti.style.setProperty('--distance', `${50 + Math.random() * 100}px`)
      document.body.appendChild(confetti)

      setTimeout(() => {
        confetti.remove()
      }, 800)
    }
  }

  const copyReferralLink = () => {
    const link = `https://rizzz.fun/waitlist?ref=${waitlistState?.referralCode}`
    navigator.clipboard.writeText(link)
    
    const copyBtn = document.getElementById('copy-btn')
    if (copyBtn) {
      const originalText = copyBtn.textContent
      copyBtn.textContent = 'COPIED ✓'
      setTimeout(() => {
        if (copyBtn) copyBtn.textContent = originalText
      }, 1500)
    }
  }

  const getReferralLink = () => {
    return `https://rizzz.fun/waitlist?ref=${waitlistState?.referralCode || 'XXXXXX'}`
  }

  const shareToTwitter = () => {
    const text = encodeURIComponent('I just joined the @Rizzz_fun waitlist — predict viral reels & win crypto with 5× multipliers. Early access only:')
    const url = encodeURIComponent(getReferralLink())
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank')
  }

  const shareToTelegram = () => {
    const text = encodeURIComponent('I just joined the @Rizzz_fun waitlist — predict viral reels & win crypto with 5× multipliers. Early access only:')
    const url = encodeURIComponent(getReferralLink())
    window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank')
  }

  const shareToWhatsApp = () => {
    const text = encodeURIComponent('I just joined the @Rizzz_fun waitlist — predict viral reels & win crypto with 5× multipliers. Early access only:')
    const url = encodeURIComponent(getReferralLink())
    window.open(`https://wa.me/?text=${text}%20${url}`, '_blank')
  }

  const progress = waitlistState ? (waitlistState.waitlistPosition / 10000) * 100 : 28.48
  const spotsToTop500 = waitlistState ? Math.max(0, waitlistState.waitlistPosition - 500) : 2348

  return (
    <div className="waitlist-page">
      <FloatingReels />
      
      <div className="waitlist-container">
        {/* Left Side - Pitch */}
        <div className="waitlist-left">
          <div className="content-wrapper">
            <Link href="/" className="wordmark">
              RIZZZ.
            </Link>

            <div className="eyebrow-badge">
              EARLY ACCESS
            </div>

            <h1 className="headline">
              GET IN BEFORE<br />
              <span className="headline-yellow">THE CROWD.</span>
            </h1>

            <p className="subtext">
              Join the waitlist for early access. First in = highest multipliers.
              Predict viral reels before anyone else and earn up to 5× on your stakes.
            </p>

            <div className="perk-list">
              <div className="perk-item">
                <div className="perk-checkmark">✓</div>
                <span>5× multiplier boost for first 500 members</span>
              </div>
              <div className="perk-item">
                <div className="perk-checkmark">✓</div>
                <span>Zero gas fees — powered by Yellow Network</span>
              </div>
              <div className="perk-item">
                <div className="perk-checkmark">✓</div>
                <span>Exclusive "Early Rizzler" badge on your profile</span>
              </div>
              <div className="perk-item">
                <div className="perk-checkmark">✓</div>
                <span>First access to high-stakes challenge pools</span>
              </div>
            </div>

            <div className="social-proof">
              <div className="proof-stat">
                <div className="proof-number" key={counter}>{counter.toLocaleString()}</div>
                <div className="proof-label">ALREADY WAITING</div>
              </div>
              <div className="proof-divider" />
              <div className="proof-stat">
                <div className="proof-number">TOP 500</div>
                <div className="proof-label">GET 5× BOOST</div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="waitlist-divider" />

        {/* Right Side - Form */}
        <div className="waitlist-right">
          <div className="form-wrapper" ref={formRef}>
            {!isSuccess ? (
              <form className="waitlist-form" onSubmit={handleSubmit}>
                <h2 className="form-heading">CLAIM YOUR SPOT</h2>
                <p className="form-subtext">Enter your wallet or email — takes 5 seconds.</p>

                <div className="input-toggle">
                  <button
                    type="button"
                    className={`toggle-btn ${inputMode === 'wallet' ? 'active' : ''}`}
                    onClick={() => setInputMode('wallet')}
                  >
                    WALLET
                  </button>
                  <button
                    type="button"
                    className={`toggle-btn ${inputMode === 'email' ? 'active' : ''}`}
                    onClick={() => setInputMode('email')}
                  >
                    EMAIL
                  </button>
                </div>

                <div className="input-wrapper">
                  <input
                    id="wallet-input"
                    type="text"
                    placeholder="0x... your wallet address"
                    value={walletInput}
                    onChange={(e) => setWalletInput(e.target.value)}
                    className={`waitlist-input ${inputMode === 'wallet' ? 'fade-in' : 'fade-out'}`}
                    style={{ 
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0
                    }}
                  />
                  <input
                    id="email-input"
                    type="email"
                    placeholder="your@email.com"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className={`waitlist-input ${inputMode === 'email' ? 'fade-in' : 'fade-out'}`}
                    style={{ 
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0
                    }}
                  />
                </div>

                <button
                  id="join-button"
                  type="submit"
                  className={`cta-button ${isLoading ? 'loading' : ''}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner" />
                      SECURING YOUR SPOT...
                    </>
                  ) : (
                    'JOIN THE WAITLIST →'
                  )}
                </button>

                <p className="legal-text">
                  No spam. No gas fees. Unsubscribe anytime.
                </p>

                <div className="form-divider">
                  <span>— OR SHARE TO MOVE UP —</span>
                </div>
              </form>
            ) : (
              <div className="success-state">
                <div className="success-message">
                  ✓ YOU&apos;RE IN AT #{waitlistState?.waitlistPosition.toLocaleString()}
                </div>

                <div className="position-card">
                  <div className="position-label">YOUR POSITION</div>
                  <div className="position-value">
                    #{waitlistState?.waitlistPosition.toLocaleString()} of 10,000 spots
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${progress}%` }} />
                  </div>
                  <div className="position-hint">
                    Refer {Math.ceil(spotsToTop500 / 10)} friends to reach TOP 500 and unlock 5× boost
                  </div>
                </div>

                <div className="referral-section">
                  <h3 className="referral-heading">MOVE UP THE LIST</h3>
                  <p className="referral-subtext">Each friend you refer moves you up 10 spots.</p>

                  <div className="referral-link-box">
                    <span className="referral-url">{getReferralLink()}</span>
                    <button
                      id="copy-btn"
                      className="copy-btn"
                      onClick={copyReferralLink}
                    >
                      COPY
                    </button>
                  </div>

                  <div className="share-row">
                    <button className="share-btn" onClick={shareToTwitter} aria-label="Share on X/Twitter">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    </button>
                    <button className="share-btn" onClick={shareToTelegram} aria-label="Share on Telegram">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161l-1.89 8.9c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.12l-6.87 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
                      </svg>
                    </button>
                    <button className="share-btn" onClick={shareToWhatsApp} aria-label="Share on WhatsApp">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      {showStickyCTA && !isSuccess && (
        <div className="sticky-cta">
          <button
            type="button"
            className="sticky-cta-button"
            onClick={() => {
              formRef.current?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            JOIN THE WAITLIST →
          </button>
        </div>
      )}
    </div>
  )
}
