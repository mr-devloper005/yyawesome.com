'use client'

import { FormEvent, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Feather, Lock, Send } from 'lucide-react'
import { SITE_CONFIG, type TaskKey } from '@/lib/site-config'
import { EditableSiteShell } from '@/editable/shell/EditableSiteShell'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'
import { pagesContent } from '@/editable/content/pages.content'

type DraftPost = {
  id: string
  task: TaskKey
  title: string
  category: string
  summary: string
  url: string
  image: string
  body: string
  createdAt: string
}

const STORE_KEY = 'slot4:created-posts'

const fieldClass = 'w-full rounded-xl border border-[#e4dbf1] bg-white px-4 py-3 text-sm font-medium text-[#2a1550] outline-none transition placeholder:text-[#9c8fb6] focus:border-[#6b00df] focus:ring-2 focus:ring-[#6b00df]/15'

const saveDraft = (draft: DraftPost) => {
  try {
    const existing = JSON.parse(window.localStorage.getItem(STORE_KEY) || '[]')
    const list = Array.isArray(existing) ? existing : []
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft, ...list].slice(0, 50)))
  } catch {
    window.localStorage.setItem(STORE_KEY, JSON.stringify([draft]))
  }
}

export default function CreatePage() {
  const { session } = useEditableLocalAuthSession()
  const defaultTask = useMemo(
    () => (SITE_CONFIG.tasks.find((task) => task.enabled && task.key !== 'listing')?.key || 'article') as TaskKey,
    []
  )
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const [summary, setSummary] = useState('')
  const [url, setUrl] = useState('')
  const [image, setImage] = useState('')
  const [body, setBody] = useState('')
  const [created, setCreated] = useState<DraftPost | null>(null)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const draft: DraftPost = {
      id: `draft-${Date.now()}`,
      task: defaultTask,
      title: title.trim(),
      category: category.trim() || 'uncategorized',
      summary: summary.trim(),
      url: url.trim(),
      image: image.trim(),
      body: body.trim(),
      createdAt: new Date().toISOString(),
    }
    saveDraft(draft)
    setCreated(draft)
    setTitle('')
    setCategory('')
    setSummary('')
    setUrl('')
    setImage('')
    setBody('')
  }

  if (!session) {
    return (
      <EditableSiteShell>
        <main className="min-h-screen bg-[#f7f3fb] px-4 py-16 text-[#2a1550] sm:px-6 lg:px-8">
          <section className="mx-auto max-w-lg rounded-2xl border border-[#e4dbf1] bg-white p-8 text-center shadow-[0_20px_60px_rgba(37,13,79,.08)] sm:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f1e9fb] text-[#6b00df]">
              <Lock className="h-6 w-6" />
            </div>
            <p className="mt-6 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#6b00df]">{pagesContent.create.locked.badge}</p>
            <h1 className="mt-3 text-2xl font-extrabold tracking-[-0.02em] sm:text-3xl">{pagesContent.create.locked.title}</h1>
            <p className="mt-3 text-sm leading-6 text-[#6f6679]">{pagesContent.create.locked.description}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/login" className="inline-flex items-center gap-2 rounded-xl bg-[#6b00df] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#5100ad]">
                Login <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/signup" className="inline-flex items-center gap-2 rounded-xl border border-[#e4dbf1] bg-white px-5 py-3 text-sm font-bold text-[#2a1550] transition hover:border-[#6b00df]">
                Sign up
              </Link>
            </div>
          </section>
        </main>
      </EditableSiteShell>
    )
  }

  return (
    <EditableSiteShell>
      <main className="min-h-screen bg-[#f7f3fb] text-[#2a1550]">
        <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-16">
          <header className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f1e9fb] text-[#6b00df]">
              <Feather className="h-5 w-5" />
            </div>
            <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#6b00df]">{pagesContent.create.hero.badge}</p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-[-0.02em] sm:text-4xl">{pagesContent.create.hero.title}</h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-[#6f6679] sm:text-base sm:leading-7">{pagesContent.create.hero.description}</p>
          </header>

          <form onSubmit={submit} className="mt-10 rounded-2xl border border-[#e4dbf1] bg-white p-6 shadow-[0_20px_60px_rgba(37,13,79,.06)] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eee8f4] pb-5">
              <h2 className="text-lg font-extrabold tracking-[-0.01em]">{pagesContent.create.formTitle}</h2>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#f1e9fb] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6b00df]">
                <CheckCircle2 className="h-3.5 w-3.5" /> {session.name}
              </span>
            </div>

            <div className="mt-6 grid gap-4">
              <label className="grid gap-1.5">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#6f6679]">Title</span>
                <input className={fieldClass} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Post title" required />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#6f6679]">Category</span>
                  <input className={fieldClass} value={category} onChange={(event) => setCategory(event.target.value)} placeholder="e.g. Technology" />
                </label>
                <label className="grid gap-1.5">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#6f6679]">Source URL</span>
                  <input className={fieldClass} value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://..." />
                </label>
              </div>
              <label className="grid gap-1.5">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#6f6679]">Featured image URL</span>
                <input className={fieldClass} value={image} onChange={(event) => setImage(event.target.value)} placeholder="https://..." />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#6f6679]">Short summary</span>
                <textarea className={`${fieldClass} min-h-24 resize-y`} value={summary} onChange={(event) => setSummary(event.target.value)} placeholder="A one- or two-sentence summary" required />
              </label>
              <label className="grid gap-1.5">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#6f6679]">Body</span>
                <textarea className={`${fieldClass} min-h-56 resize-y`} value={body} onChange={(event) => setBody(event.target.value)} placeholder="Main content, details, or description" required />
              </label>
            </div>

            {created ? (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="text-sm font-bold">{pagesContent.create.successTitle}</p>
                  <p className="mt-0.5 text-sm opacity-80">{created.title}</p>
                </div>
              </div>
            ) : null}

            <button type="submit" className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#6b00df] px-6 text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#5100ad]">
              <Send className="h-4 w-4" /> {pagesContent.create.submitLabel}
            </button>
          </form>
        </section>
      </main>
    </EditableSiteShell>
  )
}
