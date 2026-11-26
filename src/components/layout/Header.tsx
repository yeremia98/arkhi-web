'use client'

import { useState } from 'react'
import Link from 'next/link'
import { NAV_LINKS, BORDER, SHADOW, TRANSITION } from '@/lib/constants'
import Button from '@/components/ui/Button'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b-4 border-[#111827] bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="inline-block">
            <img src="/logo.png" alt="ARKHI" className="h-8 sm:h-10 w-auto" />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-[#111827] font-bold hover:underline underline-offset-4 decoration-2"
              >
                {link}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/auth" className="text-sm font-bold text-[#111827] px-4 py-2 hover:underline underline-offset-4">
              Login
            </Link>
            <Link href="/demo">
              <Button variant="accent" size="sm">
                Jadwalkan Demo
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden border-4 border-[#111827] p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <div className="w-5 h-0.5 bg-[#111827] mb-1" />
            <div className="w-5 h-0.5 bg-[#111827] mb-1" />
            <div className="w-5 h-0.5 bg-[#111827]" />
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t-4 border-[#111827] bg-[#FAFAF8]">
          <div className="px-4 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="block text-[#111827] font-bold py-2 border-b-2 border-[#111827]"
                onClick={() => setOpen(false)}
              >
                {link}
              </a>
            ))}
            <Link
              href="/auth"
              className="block text-[#111827] font-bold py-2 border-b-2 border-[#111827]"
              onClick={() => setOpen(false)}
            >
              Login
            </Link>
            <Link href="/demo" onClick={() => setOpen(false)}>
              <Button variant="accent" size="sm" className="w-full">
                Jadwalkan Demo
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
