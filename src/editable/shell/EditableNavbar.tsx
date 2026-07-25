'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Menu, Search, UserPlus, LogIn, X, PlusCircle, UserRound } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableNavbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()
  const navItems = useMemo(
    () => SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'listing').map((task) => ({ label: task.label, href: task.route })),
    []
  )

  return (
    <header className="sticky top-0 z-50 bg-[linear-gradient(90deg,#32165b,#4d1699,#32165b)] text-[var(--editable-nav-text)] shadow-[0_8px_22px_rgba(37,13,79,.18)]">
      <div className="h-[4px] bg-[#ffe64b]" />

      <nav className="mx-auto flex min-h-[68px] w-full max-w-[var(--editable-container)] items-center gap-5 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex shrink-0 items-center gap-3 pr-4">
          <img
            src="/favicon.png?v=20260413"
            alt={SITE_CONFIG.name}
            className="h-11 w-11 shrink-0 object-contain transition group-hover:rotate-3"
          />
          <span className="hidden min-w-0 md:block">
            <span className="editable-display block max-w-[200px] truncate text-xl font-semibold leading-none tracking-[0.01em]">{SITE_CONFIG.name}</span>
            <span className="mt-1 block max-w-[200px] truncate text-[9px] font-bold uppercase tracking-[0.22em] text-white/60">
              {globalContent.nav?.tagline || SITE_CONFIG.tagline}
            </span>
          </span>
        </Link>

        <div className="hidden items-stretch gap-0 lg:flex">
          {navItems.slice(0, 5).map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex items-center gap-1 px-3 text-[12px] font-semibold transition ${
                  active ? 'text-[#ffe64b]' : 'text-white/85 hover:text-white'
                }`}
              >
                {item.label} <ChevronDown className="h-3 w-3 opacity-60" />
                {active ? <span className="absolute inset-x-3 -bottom-[24px] h-[3px] bg-[#ffe64b]" /> : null}
              </Link>
            )
          })}
        </div>

        <form action="/search" className="mx-auto hidden min-w-0 flex-1 justify-center xl:flex">
          <label className="flex w-full max-w-[220px] items-center gap-2 rounded-lg bg-white/10 px-3 py-2 transition focus-within:bg-white">
            <Search className="h-4 w-4 shrink-0 text-white/70" />
            <input
              name="q"
              type="search"
              placeholder="Search posts"
              className="min-w-0 flex-1 bg-transparent text-sm font-medium outline-none placeholder:text-white/60 focus:text-[#241538] focus:placeholder:text-[#857794]"
            />
          </label>
        </form>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          {session ? (
            <>
              <span className="hidden items-center gap-2 text-sm font-bold text-white md:inline-flex"><UserRound className="h-4 w-4 text-[#ffe64b]" /> {session.name || session.email}</span>
              <Link
                href="/create"
                className="hidden items-center gap-2 rounded-lg border border-white/25 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/10 sm:inline-flex"
              >
                <PlusCircle className="h-3.5 w-3.5" /> Create
              </Link>
              <button
                type="button"
                onClick={logout}
                className="hidden items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#37155f] transition hover:bg-[#ffe64b] sm:inline-flex"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-white transition hover:bg-white/10 sm:inline-flex"
              >
                <LogIn className="h-3.5 w-3.5" /> Login
              </Link>
              <Link
                href="/signup"
                className="hidden items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-[#37155f] transition hover:bg-[#ffe64b] sm:inline-flex"
              >
                <UserPlus className="h-3.5 w-3.5" /> Sign up
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="rounded-lg border border-white/25 bg-white/10 p-2 lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="border-t border-white/10 bg-[#2b1050] px-4 py-5 lg:hidden">
          <form action="/search" className="mb-5 flex items-center gap-2 border-b border-[var(--slot4-accent)]/30 pb-2">
            <Search className="h-4 w-4 text-[var(--slot4-accent)]" />
            <input name="q" type="search" placeholder="Search posts" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--slot4-muted-text)]" />
          </form>
          <div className="grid gap-1">
            {[{ label: 'Home', href: '/' }, ...navItems, { label: 'Contact', href: '/contact' }, ...(session ? [{ label: session.name || session.email, href: '/profile' }, { label: 'Create', href: '/create' }] : [{ label: 'Login', href: '/login' }, { label: 'Sign up', href: '/signup' }])].map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`border-l-2 px-4 py-3 text-sm font-semibold uppercase tracking-[0.16em] ${
                    active
                      ? 'border-[#ffe64b] bg-white/10 text-[#ffe64b]'
                      : 'border-transparent text-white/75 hover:border-white/40 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>
        </div>
      ) : null}
    </header>
  )
}
