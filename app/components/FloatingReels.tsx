'use client'

import { useEffect, useRef } from 'react'

interface ReelCard {
  id: number
  x: number
  y: number
  speedX: number
  speedY: number
  rotation: number
  rotationSpeed: number
  size: number
}

export default function FloatingReels() {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<ReelCard[]>([])

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    
    // Wait for container to have dimensions
    const initAnimation = () => {
      const width = container.offsetWidth || window.innerWidth
      const height = container.offsetHeight || window.innerHeight
      
      if (width === 0 || height === 0) {
        requestAnimationFrame(initAnimation)
        return
      }

      const cards: ReelCard[] = []

      // Create 12 floating reel cards
      for (let i = 0; i < 12; i++) {
        cards.push({
          id: i,
          x: Math.random() * width,
          y: Math.random() * height,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          rotation: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 0.5,
          size: 80 + Math.random() * 60,
        })
      }

      cardsRef.current = cards

      // Initialize DOM elements
      cards.forEach((card) => {
        const div = document.createElement('div')
        div.id = `reel-${card.id}`
        div.className = 'floating-reel-card'
        div.style.width = `${card.size}px`
        div.style.height = `${card.size * 1.4}px`
        div.style.position = 'absolute'
        div.style.left = '0'
        div.style.top = '0'
        container.appendChild(div)
      })

      const animate = () => {
        const currentWidth = container.offsetWidth || window.innerWidth
        const currentHeight = container.offsetHeight || window.innerHeight
        
        cards.forEach((card) => {
          card.x += card.speedX
          card.y += card.speedY
          card.rotation += card.rotationSpeed

          // Bounce off edges
          if (card.x < 0 || card.x > currentWidth) card.speedX *= -1
          if (card.y < 0 || card.y > currentHeight) card.speedY *= -1

          // Keep within bounds
          card.x = Math.max(0, Math.min(currentWidth, card.x))
          card.y = Math.max(0, Math.min(currentHeight, card.y))
        })

        // Update DOM
        cards.forEach((card) => {
          const element = document.getElementById(`reel-${card.id}`)
          if (element) {
            element.style.transform = `translate(${card.x}px, ${card.y}px) rotate(${card.rotation}deg)`
          }
        })

        requestAnimationFrame(animate)
      }

      animate()
    }

    initAnimation()

    return () => {
      const elements = container.querySelectorAll('.floating-reel-card')
      elements.forEach((el) => el.remove())
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="floating-reels-container"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}
    />
  )
}
