'use client'

import { useState, useRef, useEffect } from 'react'
import { ImagePlaceholder } from './ui/Skeleton'

interface LazyImageProps {
  src: string
  alt: string
  className?: string
  label?: string
}

export default function LazyImage({ src, alt, className, label }: LazyImageProps) {
  const [loaded, setLoaded] = useState(false)
  const [inView, setInView] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`relative ${className || ''}`}>
      {!loaded && <ImagePlaceholder label={label} />}
      {inView && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover border-4 border-[#111827] shadow-[6px_6px_0px_0px_#111827] transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0 absolute inset-0'
          }`}
        />
      )}
    </div>
  )
}
