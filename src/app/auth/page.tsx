'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin')

  return (
    <div className="min-h-screen bg-[#E8EDFF] flex items-center justify-center p-4 sm:p-8">
      <div className="relative flex items-center w-full max-w-[950px] h-[520px]">
        {/* Left: Sidebar */}
        <div className="absolute left-0 top-[30px] bottom-[30px] w-16 bg-white rounded-l-2xl flex flex-col items-center py-6 z-20">
          {/* Nav items */}
          <div className="flex flex-col gap-6 mt-auto">
            <Link
              href="/"
              className="flex flex-col items-center gap-1 text-[#111827]/40 hover:text-[#111827]/60 transition-all"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span className="text-[10px] font-semibold">Home</span>
            </Link>
            <button
              onClick={() => setActiveTab('signin')}
              className={`relative flex flex-col items-center gap-1 transition-all ${
                activeTab === 'signin'
                  ? 'text-[#4A6CF7]'
                  : 'text-[#111827]/40 hover:text-[#111827]/60'
              }`}
            >
              {activeTab === 'signin' && (
                <div className="absolute -left-[25px] top-0 bottom-0 w-1 bg-[#4A6CF7] rounded-r" />
              )}
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="text-[10px] font-semibold">Sign In</span>
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className={`relative flex flex-col items-center gap-1 transition-all ${
                activeTab === 'signup'
                  ? 'text-[#4A6CF7]'
                  : 'text-[#111827]/40 hover:text-[#111827]/60'
              }`}
            >
              {activeTab === 'signup' && (
                <div className="absolute -left-[25px] top-0 bottom-0 w-1 bg-[#4A6CF7] rounded-r" />
              )}
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              <span className="text-[10px] font-semibold">Sign Up</span>
            </button>
          </div>
        </div>

        {/* Blue Panel - taller than white */}
        <div className="absolute left-16 right-0 top-0 bottom-0 bg-[#4A6CF7] rounded-2xl p-10 flex flex-col text-white z-10">
          <div className="mb-4">
            <img src="/logo-white.png" alt="ARKHI" className="h-8 w-auto" />
          </div>
          {activeTab === 'signin' ? (
            <>
              <h2 className="text-3xl font-extrabold mb-2">Welcome Back.</h2>
              <p className="text-white/70 font-medium text-sm mb-6">Please enter your credentials.</p>
              <div className="flex-1 flex items-center justify-center">
                <svg className="w-full h-full max-w-[380px] max-h-[320px]" viewBox="0 0 400 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Main Building */}
                  <rect x="100" y="80" width="180" height="200" rx="8" fill="white" fillOpacity="0.15"/>
                  <rect x="120" y="105" width="35" height="35" rx="4" fill="white" fillOpacity="0.3"/>
                  <rect x="165" y="105" width="35" height="35" rx="4" fill="white" fillOpacity="0.3"/>
                  <rect x="210" y="105" width="35" height="35" rx="4" fill="white" fillOpacity="0.3"/>
                  <rect x="255" y="105" width="35" height="35" rx="4" fill="white" fillOpacity="0.2"/>
                  <rect x="120" y="155" width="35" height="35" rx="4" fill="white" fillOpacity="0.3"/>
                  <rect x="165" y="155" width="35" height="35" rx="4" fill="white" fillOpacity="0.3"/>
                  <rect x="210" y="155" width="35" height="35" rx="4" fill="white" fillOpacity="0.3"/>
                  <rect x="255" y="155" width="35" height="35" rx="4" fill="white" fillOpacity="0.2"/>
                  <rect x="165" y="225" width="50" height="55" rx="4" fill="white" fillOpacity="0.4"/>
                  {/* Crane */}
                  <rect x="310" y="30" width="10" height="250" rx="2" fill="white" fillOpacity="0.25"/>
                  <rect x="260" y="30" width="100" height="6" rx="2" fill="white" fillOpacity="0.25"/>
                  <line x1="260" y1="36" x2="315" y2="80" stroke="white" strokeOpacity="0.2" strokeWidth="2"/>
                  <line x1="360" y1="36" x2="315" y2="80" stroke="white" strokeOpacity="0.2" strokeWidth="2"/>
                  <rect x="340" y="36" width="30" height="18" rx="2" fill="white" fillOpacity="0.3"/>
                  <line x1="355" y1="54" x2="355" y2="90" stroke="white" strokeOpacity="0.2" strokeWidth="2"/>
                  <rect x="340" y="88" width="30" height="20" rx="2" fill="white" fillOpacity="0.2"/>
                  {/* Gear */}
                  <circle cx="60" cy="100" r="35" stroke="white" strokeOpacity="0.3" strokeWidth="4" fill="none"/>
                  <circle cx="60" cy="100" r="14" fill="white" fillOpacity="0.3"/>
                  <rect x="54" y="58" width="12" height="14" rx="2" fill="white" fillOpacity="0.3"/>
                  <rect x="54" y="128" width="12" height="14" rx="2" fill="white" fillOpacity="0.3"/>
                  <rect x="18" y="94" width="14" height="12" rx="2" fill="white" fillOpacity="0.3"/>
                  <rect x="88" y="94" width="14" height="12" rx="2" fill="white" fillOpacity="0.3"/>
                  {/* Small gear */}
                  <circle cx="35" cy="170" r="18" stroke="white" strokeOpacity="0.2" strokeWidth="3" fill="none"/>
                  <circle cx="35" cy="170" r="7" fill="white" fillOpacity="0.2"/>
                </svg>
              </div>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-extrabold mb-2">Sign Up Now.</h2>
              <p className="text-white/70 font-medium text-sm mb-6">Join the crowd and get started.</p>
              <div className="flex-1 flex items-center justify-center">
                <svg className="w-full h-full max-w-[380px] max-h-[320px]" viewBox="0 0 400 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Blueprint */}
                  <rect x="40" y="30" width="260" height="180" rx="8" fill="white" fillOpacity="0.15"/>
                  <rect x="65" y="55" width="80" height="50" rx="4" stroke="white" strokeOpacity="0.4" strokeWidth="2" fill="none"/>
                  <rect x="155" y="55" width="130" height="110" rx="4" stroke="white" strokeOpacity="0.4" strokeWidth="2" fill="none"/>
                  <rect x="65" y="115" width="80" height="80" rx="4" stroke="white" strokeOpacity="0.4" strokeWidth="2" fill="none"/>
                  <line x1="65" y1="155" x2="145" y2="155" stroke="white" strokeOpacity="0.3" strokeWidth="2"/>
                  <circle cx="220" cy="110" r="28" stroke="white" strokeOpacity="0.4" strokeWidth="2" fill="none"/>
                  <circle cx="220" cy="110" r="12" stroke="white" strokeOpacity="0.3" strokeWidth="2" fill="none"/>
                  {/* Hard hat */}
                  <ellipse cx="330" cy="180" rx="50" ry="22" fill="white" fillOpacity="0.3"/>
                  <path d="M280 180 Q280 140 330 125 Q380 140 380 180" fill="white" fillOpacity="0.25"/>
                  <rect x="275" y="177" width="110" height="10" rx="5" fill="white" fillOpacity="0.35"/>
                  {/* Pencil */}
                  <rect x="340" y="240" width="14" height="65" rx="2" fill="white" fillOpacity="0.3" transform="rotate(-15 340 240)"/>
                  <polygon points="340,305 347,325 354,305" fill="white" fillOpacity="0.3" transform="rotate(-15 347 315)"/>
                  {/* Ruler */}
                  <rect x="30" y="240" width="100" height="12" rx="2" fill="white" fillOpacity="0.2"/>
                  <line x1="50" y1="240" x2="50" y2="252" stroke="white" strokeOpacity="0.3" strokeWidth="2"/>
                  <line x1="70" y1="240" x2="70" y2="252" stroke="white" strokeOpacity="0.3" strokeWidth="2"/>
                  <line x1="90" y1="240" x2="90" y2="252" stroke="white" strokeOpacity="0.3" strokeWidth="2"/>
                  <line x1="110" y1="240" x2="110" y2="252" stroke="white" strokeOpacity="0.3" strokeWidth="2"/>
                </svg>
              </div>
            </>
          )}
        </div>

        {/* Right: Form Panel - shorter, overlapping blue */}
        <div className="absolute right-0 top-[40px] bottom-[40px] w-[340px] bg-white rounded-2xl p-8 flex flex-col justify-center z-30">
          {activeTab === 'signin' ? (
            <div>
              <p className="text-[#111827]/50 font-medium text-sm mb-6">
                Don&apos;t have an account?{' '}
                <button
                  onClick={() => setActiveTab('signup')}
                  className="text-[#4A6CF7] font-bold hover:underline"
                >
                  Sign Up.
                </button>
              </p>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-semibold text-[#111827] mb-1.5">Email</label>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="youremail@gmail.com"
                      className="w-full px-4 py-3 border border-[#E0E0E0] rounded-xl text-[#111827] font-medium placeholder:text-[#111827]/30 focus:outline-none focus:border-[#4A6CF7] focus:ring-1 focus:ring-[#4A6CF7] transition-all bg-white text-sm"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <svg className="w-4 h-4 text-[#111827]/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#111827] mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="••••••••••"
                      className="w-full px-4 py-3 border border-[#E0E0E0] rounded-xl text-[#111827] font-medium placeholder:text-[#111827]/30 focus:outline-none focus:border-[#4A6CF7] focus:ring-1 focus:ring-[#4A6CF7] transition-all bg-white text-sm"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <svg className="w-4 h-4 text-[#111827]/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#4A6CF7] text-white font-semibold rounded-xl hover:bg-[#3B5DE7] transition-colors mt-1"
                >
                  Sign In
                </button>
              </form>

              <p className="text-[10px] text-[#111827]/40 font-medium mt-6 leading-relaxed">
                By clicking Sign In you agree to our terms and conditions, privacy policy and reusability rules.
              </p>
            </div>
          ) : (
            <div>
              <p className="text-[#111827]/50 font-medium text-sm mb-6">
                Already have an account?{' '}
                <button
                  onClick={() => setActiveTab('signin')}
                  className="text-[#4A6CF7] font-bold hover:underline"
                >
                  Sign In.
                </button>
              </p>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-semibold text-[#111827] mb-1.5">Username</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="myusername"
                      className="w-full px-4 py-3 border border-[#E0E0E0] rounded-xl text-[#111827] font-medium placeholder:text-[#111827]/30 focus:outline-none focus:border-[#4A6CF7] focus:ring-1 focus:ring-[#4A6CF7] transition-all bg-white text-sm"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <svg className="w-4 h-4 text-[#111827]/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#111827] mb-1.5">Email</label>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="youremail@gmail.com"
                      className="w-full px-4 py-3 border border-[#E0E0E0] rounded-xl text-[#111827] font-medium placeholder:text-[#111827]/30 focus:outline-none focus:border-[#4A6CF7] focus:ring-1 focus:ring-[#4A6CF7] transition-all bg-white text-sm"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <svg className="w-4 h-4 text-[#111827]/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#111827] mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="••••••••••"
                      className="w-full px-4 py-3 border border-[#E0E0E0] rounded-xl text-[#111827] font-medium placeholder:text-[#111827]/30 focus:outline-none focus:border-[#4A6CF7] focus:ring-1 focus:ring-[#4A6CF7] transition-all bg-white text-sm"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <svg className="w-4 h-4 text-[#111827]/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#4A6CF7] text-white font-semibold rounded-xl hover:bg-[#3B5DE7] transition-colors mt-1"
                >
                  Sign Up
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
