'use client'

import Link from 'next/link'
import { ArrowUpRight, LogOut, Sparkles } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { globalContent } from '@/editable/content/global.content'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableFooter() {
  const taskLinks = SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'listing')
  const year = new Date().getFullYear()
  const { session, logout } = useEditableLocalAuthSession()

  return (
    <footer className="bg-[var(--editable-footer-bg)] text-[var(--editable-footer-text)]">
      <div className="h-[5px] bg-[linear-gradient(90deg,#ffe64b_0_18%,#8c43e9_18%_100%)]" />
      <div className="mx-auto grid max-w-[var(--editable-container)] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_.8fr_.8fr] lg:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <img src="/favicon.png?v=20260413" alt={SITE_CONFIG.name} className="h-12 w-12 shrink-0 object-contain" />
            <span className="editable-display text-xl font-bold">{SITE_CONFIG.name}</span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/60">{globalContent.footer?.description || SITE_CONFIG.description}</p>
          <p className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#c8a5ff]"><Sparkles className="h-4 w-4 text-[#ffe64b]" /> {globalContent.footer?.tagline}</p>
        </div>
        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#c8a5ff]">Explore</h3>
          <div className="mt-4 grid gap-2">
            {taskLinks.map((task) => <Link key={task.key} href={task.route} className="inline-flex items-center gap-2 text-sm font-medium text-white/60 transition hover:text-white">{task.label} <ArrowUpRight className="h-3.5 w-3.5" /></Link>)}
          </div>
        </div>
        <div>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.26em] text-[#c8a5ff]">Site</h3>
          <div className="mt-4 grid gap-2">
            {[['About', '/about'], ['Contact', '/contact'], ...(session ? [['Create', '/create']] : [['Login', '/login'], ['Sign up', '/signup']])].map(([label, href]) => (
              <Link key={href} href={href} className="text-sm font-medium text-white/60 transition hover:text-white">{label}</Link>
            ))}
            {session ? <button type="button" onClick={logout} className="mt-2 inline-flex w-fit items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-left text-sm font-bold text-white transition hover:border-[#ffe64b] hover:text-[#ffe64b]"><LogOut className="h-4 w-4" /> Logout</button> : null}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs font-medium tracking-[0.12em] text-white/40">© {year} {SITE_CONFIG.name}. All rights reserved.</div>
    </footer>
  )
}
