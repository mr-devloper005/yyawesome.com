import Link from 'next/link'
import { ArrowRight, BookOpen, CheckCircle2, Search, Sparkles, Tag } from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import { getPostTaskKey, type HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { getEditableCategory, getEditableExcerpt, getEditablePostImage, postHref } from '@/editable/cards/PostCards'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const container = 'mx-auto w-full max-w-[1180px] px-4 sm:px-6 lg:px-8'

function mergePosts(posts: SitePost[], timeSections: HomeTimeSection[]) {
  return Array.from(
    new Map(
      [...posts, ...timeSections.flatMap((section) => section.posts)]
        .filter((post) => post?.title && getPostTaskKey(post) !== 'listing')
        .map((post) => [post.slug || post.id || post.title, post])
    ).values()
  )
}

function safeHref(route: string, post: SitePost) {
  return post.slug ? postHref('article', post, route) : route
}

export function EditableHomeHero({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = mergePosts(posts, timeSections)
  const cover = pool.find((post) => !getEditablePostImage(post).includes('placeholder'))
  const tasks = SITE_CONFIG.tasks.filter((task) => task.enabled && task.key !== 'listing')
  return (
    <section className="yy-hero relative overflow-hidden text-white">
      <div className="yy-skyline absolute inset-x-0 bottom-0 h-[70%]" aria-hidden="true" />
      <div className={`${container} relative grid min-h-[505px] items-center gap-10 py-16 lg:grid-cols-[1.08fr_.92fr]`}>
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] backdrop-blur">
            <Sparkles className="h-4 w-4 text-[#ffe64b]" /> Discover something useful
          </span>
          <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.04] tracking-[-.045em] sm:text-5xl lg:text-[3.7rem]">
            Ideas to explore. Stories worth reading.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
            Browse practical articles, guides, and insights in one lively discovery hub.
          </p>
          <form action="/search" className="mt-8 overflow-hidden rounded-2xl bg-white p-2 shadow-[0_22px_60px_rgba(29,8,77,.32)]">
            <div className="flex items-center">
              <Search className="ml-3 h-5 w-5 shrink-0 text-[#6c5a86]" />
              <input name="q" type="search" placeholder="Search articles, guides, or topics" className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm font-medium text-[#241538] outline-none placeholder:text-[#857794]" />
              <button className="rounded-xl bg-[#6900df] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#5100ad] sm:px-7">Search</button>
            </div>
          </form>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
            <span className="mr-1 font-semibold text-white/70">Popular:</span>
            {tasks.slice(0, 4).map((task) => <Link key={task.key} href={task.route} className="rounded-lg bg-white/12 px-3 py-1.5 font-semibold backdrop-blur transition hover:bg-white/22">{task.label}</Link>)}
          </div>
        </div>
        <div className="yy-float relative hidden min-h-[370px] lg:block">
          <div className="absolute inset-3 rotate-3 rounded-[3rem] border-2 border-white/35" />
          <div className="absolute inset-8 -rotate-2 overflow-hidden rounded-[2.5rem] border border-white/25 bg-[#e9dcff] shadow-2xl">
            {cover ? <img src={getEditablePostImage(cover)} alt="" className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,#ece2ff,#c8adff)]"><BookOpen className="h-24 w-24 text-[#6b23d8]" /></div>}
            <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(transparent,rgba(35,12,79,.92))] p-7 pt-20">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#ffe64b]">{cover ? getEditableCategory(cover) : 'Fresh reads'}</p>
              <p className="mt-2 line-clamp-2 text-xl font-bold">{cover?.title || 'Discover standout ideas and stories'}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function EditableStoryRail({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = mergePosts(posts, timeSections).slice(0, 10)
  if (!pool.length) return null
  const loop = [...pool, ...pool]
  return (
    <section className="border-b border-[#e8e1f2] bg-white py-12">
      <div className={container}>
        <div className="flex items-end justify-between gap-4">
          <div><p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#6b00df]">Fresh discoveries</p><h2 className="mt-2 text-3xl font-extrabold tracking-[-.035em]">Explore what’s new</h2></div>
          <Link href={primaryRoute} className="hidden items-center gap-2 rounded-lg border border-[#6b00df] px-4 py-2 text-sm font-bold text-[#6b00df] sm:flex">View all <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
      <div className="yy-marquee mt-7 overflow-hidden">
        <div className="yy-marquee-track flex w-max gap-5 px-5">
          {loop.map((post, index) => (
            <Link key={`${post.id || post.slug}-${index}`} href={safeHref(primaryRoute, post)} className="group w-[290px] shrink-0 overflow-hidden rounded-xl border border-[#e1d9eb] bg-white transition hover:-translate-y-1 hover:shadow-xl">
              <div className="h-36 overflow-hidden bg-[#eee8f5]"><img src={getEditablePostImage(post)} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
              <div className="p-4"><p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#6b00df]">{getEditableCategory(post)}</p><h3 className="mt-2 line-clamp-2 text-base font-bold leading-snug">{post.title}</h3></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function EditableMagazineSplit({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = mergePosts(posts, timeSections)
  if (!pool.length) return null
  const [lead, ...rest] = pool
  return (
    <section className="bg-[#faf8fd] py-14 sm:py-16">
      <div className={container}>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div><h2 className="text-3xl font-extrabold tracking-[-.035em]">Guides and insights</h2><p className="mt-2 text-[#6f6679]">Useful reads for better everyday decisions.</p></div>
          <Link href={primaryRoute} className="text-sm font-bold text-[#6b00df]">See all articles →</Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.25fr_.75fr]">
          <Link href={safeHref(primaryRoute, lead)} className="group relative min-h-[420px] overflow-hidden rounded-2xl bg-[#2c1451] text-white">
            <img src={getEditablePostImage(lead)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-65 transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_20%,rgba(27,8,61,.94))]" />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9"><p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#ffe64b]">{getEditableCategory(lead)}</p><h3 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">{lead.title}</h3><p className="mt-3 line-clamp-2 max-w-2xl text-sm leading-6 text-white/75">{getEditableExcerpt(lead, 170)}</p></div>
          </Link>
          <div className="grid gap-3">
            {rest.slice(0, 4).map((post, index) => (
              <Link key={post.id || post.slug} href={safeHref(primaryRoute, post)} className="group grid grid-cols-[94px_1fr] gap-4 rounded-xl border border-[#e3dcec] bg-white p-3 transition hover:border-[#9b65e4] hover:shadow-lg">
                <img src={getEditablePostImage(post)} alt="" className="h-24 w-full rounded-lg object-cover" />
                <div className="min-w-0 py-1"><span className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[#7a20df]">0{index + 1} · {getEditableCategory(post)}</span><h3 className="mt-2 line-clamp-2 font-bold leading-snug group-hover:text-[#6500d4]">{post.title}</h3></div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function EditableTimeCollections({ primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = mergePosts(posts, timeSections).slice(0, 6)
  if (!pool.length) return null
  return (
    <section className="bg-white py-14 sm:py-16">
      <div className={container}>
        <div className="text-center"><p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#6b00df]">Recommended</p><h2 className="mt-2 text-3xl font-extrabold tracking-[-.035em]">Reads worth your time</h2><p className="mx-auto mt-3 max-w-2xl text-[#6f6679]">Handpicked articles and guides with clear, practical takeaways.</p></div>
        <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {pool.map((post, index) => (
            <Link key={post.id || post.slug} href={safeHref(primaryRoute, post)} className="group rounded-xl border border-[#ded5e9] bg-white p-5 transition hover:-translate-y-1 hover:border-[#8b45df] hover:shadow-xl">
              <div className="flex items-start gap-4"><div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f1e9fb]"><img src={getEditablePostImage(post)} alt="" className="h-full w-full object-cover" /></div><div className="min-w-0"><h3 className="line-clamp-2 font-extrabold leading-snug">{post.title}</h3><p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#756a80]"><Tag className="h-3 w-3 text-[#6b00df]" /> {getEditableCategory(post)}</p></div></div>
              <div className="mt-5 flex items-center justify-between border-t border-[#eee8f4] pt-4 text-xs"><span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700"><CheckCircle2 className="h-4 w-4" /> Read the article</span><ArrowRight className="h-4 w-4 text-[#6b00df] transition group-hover:translate-x-1" /></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function EditableHomeCta() {
  return (
    <section className="bg-[#f7f3fb] py-14">
      <div className={container}>
        <div className="relative overflow-hidden rounded-2xl border border-[#dacdeb] bg-white px-7 py-10 text-center shadow-sm sm:px-12">
          <div className="absolute -left-10 -top-16 h-44 w-44 rounded-full bg-[#eee2ff]" />
          <div className="absolute -bottom-24 -right-8 h-48 w-48 rounded-full bg-[#fff5a4]" />
          <div className="relative"><BookOpen className="mx-auto h-8 w-8 text-[#6b00df]" /><h2 className="mt-4 text-3xl font-extrabold tracking-[-.035em]">Have something useful to share?</h2><p className="mx-auto mt-3 max-w-xl text-[#716779]">Publish an article and help more people discover ideas that matter.</p><Link href="/create" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#6900df] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#5100ad]">Create a post <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </div>
    </section>
  )
}
