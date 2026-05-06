'use client'
import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { logOut } from '@/lib/auth'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, userDoc, loading } = useAuth()
  const router = useRouter()

  const handleSignOut = async () => {
    await logOut()
    setOpen(false)
    router.push('/')
  }

  const navLinks = user
    ? [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Course', href: '/course' },
        { label: 'Lab', href: '/lab' },
      ]
    : [
        { label: 'Course', href: '/course' },
        { label: 'Language Lab', href: '/lab' },
        { label: 'Assessment', href: '/quiz' },
      ]

  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.06]"
      style={{ background: 'rgba(5,15,30,0.85)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-accent font-black text-xl tracking-tight">AI</span>
            <span className="text-white/80 font-semibold text-sm hidden sm:block">Parenting Academy</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center gap-6">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href}
                className="text-gray-400 hover:text-accent text-sm font-medium transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA / Auth */}
          <div className="hidden sm:flex items-center gap-3">
            {loading ? (
              <div className="w-24 h-8 bg-white/5 rounded-full animate-pulse" />
            ) : user ? (
              <>
                <span className="text-gray-400 text-sm">
                  {userDoc?.name ?? user.displayName ?? user.email?.split('@')[0]}
                </span>
                <button
                  onClick={handleSignOut}
                  className="text-xs text-gray-500 hover:text-accent transition-colors border border-white/10 rounded-full px-3 py-1.5">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link href="/login"
                  className="text-gray-400 hover:text-white text-sm font-medium transition-colors">
                  Sign in
                </Link>
                <Link href="/signup"
                  className="bg-accent text-primary text-sm font-bold px-5 py-2 rounded-full hover:shadow-glow hover:scale-105 transition-all duration-200">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="sm:hidden text-gray-400 hover:text-accent transition-colors p-1"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="sm:hidden pb-5 space-y-1 border-t border-white/[0.06] pt-3 animate-fade-in">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
                className="block py-2.5 px-3 text-gray-300 hover:text-accent hover:bg-white/[0.04] rounded-lg transition-colors text-sm">
                {l.label}
              </Link>
            ))}
            <div className="pt-2 space-y-2">
              {user ? (
                <button onClick={handleSignOut}
                  className="block w-full text-center text-sm text-gray-400 border border-white/10 rounded-full py-2.5">
                  Sign out
                </button>
              ) : (
                <>
                  <Link href="/login" onClick={() => setOpen(false)}
                    className="block text-center text-sm text-gray-300 border border-white/10 rounded-full py-2.5">
                    Sign in
                  </Link>
                  <Link href="/signup" onClick={() => setOpen(false)}
                    className="block text-center text-sm font-bold bg-accent text-primary rounded-full py-2.5">
                    Get Started Free
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
