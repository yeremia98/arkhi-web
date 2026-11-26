'use client'

import { useEffect, useRef, useState } from 'react'

interface AnimatedProps {
  children: React.ReactNode
  className?: string
  delay?: number
  animation?: 'fade-up' | 'fade-in' | 'slide-up' | 'scale-in'
}

const animations = {
  'fade-up': 'opacity-0 translate-y-8',
  'fade-in': 'opacity-0',
  'slide-up': 'opacity-0 translate-y-12',
  'scale-in': 'opacity-0 scale-95',
}

export default function AnimatedSection({
  children,
  className = '',
  delay = 0,
  animation = 'fade-up',
}: AnimatedProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`${className} ${animations[animation]} ${
        visible
          ? '!opacity-100 !translate-y-0 !scale-100 transition-all duration-700 ease-out'
          : ''
      }`}
      style={{
        transitionDelay: `${delay}ms`,
        transitionProperty: 'opacity, transform',
      }}
    >
      {children}
    </div>
  )
}

export function AnimatedCard({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  return (
    <AnimatedSection animation="fade-up" delay={delay} className={className}>
      <div className="group transition-all duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#111827] h-full">
        {children}
      </div>
    </AnimatedSection>
  )
}
