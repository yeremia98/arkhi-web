'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function DemoPage() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="min-h-screen bg-[#FAFAF8] flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-6">
            <img src="/logo.png" alt="ARKHI" className="h-10 w-auto" />
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-3">
            Jadwalkan Demo
          </h1>
          <p className="text-[#111827]/60 font-medium">
            Lihat bagaimana ARKHI dapat mentransformasi operasi konstruksi Anda.
          </p>
        </div>

        {/* Card */}
        <div className="border-4 border-[#111827] bg-white shadow-[6px_6px_0px_0px_#111827] p-8 sm:p-10">
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-20 h-20 border-4 border-[#111827] bg-[#16A34A] shadow-[4px_4px_0px_0px_#111827] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-extrabold text-[#111827] mb-3">
                Terima Kasih!
              </h3>
              <p className="text-[#111827]/60 font-medium mb-8">
                Tim kami akan menghubungi Anda dalam 1×24 jam untuk menjadwalkan demo.
              </p>
              <Link
                href="/"
                className="inline-block px-6 py-3 border-4 border-[#111827] bg-[#F59E0B] shadow-[4px_4px_0px_0px_#111827] font-bold text-[#111827] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#111827] transition-all"
              >
                ← Kembali ke Beranda
              </Link>
            </div>
          ) : (
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault()
                setSubmitted(true)
              }}
            >
              <div>
                <label className="block text-sm font-bold text-[#111827] mb-2">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  required
                  className="w-full px-4 py-3 border-4 border-[#111827] bg-[#FAFAF8] font-medium placeholder:text-[#111827]/30 focus:outline-none focus:shadow-[4px_4px_0px_0px_#C9A45C] transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#111827] mb-2">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="youremail@gmail.com"
                  required
                  className="w-full px-4 py-3 border-4 border-[#111827] bg-[#FAFAF8] font-medium placeholder:text-[#111827]/30 focus:outline-none focus:shadow-[4px_4px_0px_0px_#C9A45C] transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#111827] mb-2">
                  Perusahaan
                </label>
                <input
                  type="text"
                  placeholder="PT Bangun Karya"
                  required
                  className="w-full px-4 py-3 border-4 border-[#111827] bg-[#FAFAF8] font-medium placeholder:text-[#111827]/30 focus:outline-none focus:shadow-[4px_4px_0px_0px_#C9A45C] transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[#111827] mb-2">
                  No. Telepon
                </label>
                <input
                  type="tel"
                  placeholder="08123456789"
                  required
                  className="w-full px-4 py-3 border-4 border-[#111827] bg-[#FAFAF8] font-medium placeholder:text-[#111827]/30 focus:outline-none focus:shadow-[4px_4px_0px_0px_#C9A45C] transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 border-4 border-[#111827] bg-[#F59E0B] shadow-[6px_6px_0px_0px_#111827] font-bold text-[#111827] text-lg hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#111827] transition-all mt-2"
              >
                Jadwalkan Demo
              </button>
            </form>
          )}
        </div>

        {/* Back link */}
        {!submitted && (
          <div className="text-center mt-6">
            <Link
              href="/"
              className="text-sm font-bold text-[#111827]/50 hover:text-[#111827] transition-colors"
            >
              ← Kembali ke beranda
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
