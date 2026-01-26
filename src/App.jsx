import React, { useCallback, useEffect, useMemo, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import Navbar from './components/Navbar.jsx'
import { Badge, Button, Card, CardHeader, CardTitle, CardText, Container, SectionTitle } from './components/ui.jsx'
import { profile } from './data/profile.js'
import { ArrowRight, Mail, MapPin } from 'lucide-react'
import { useTheme } from './lib/theme.js'

/* =========================
   HERO
========================= */
function Hero() {
  return (
    <Container className="py-12 sm:py-16">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-slate-900/5 px-4 py-2 text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Open to opportunities • On-site / Hybrid / Remote
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl text-slate-900 dark:text-slate-100">
            {profile.name} — <span className="text-slate-700 dark:text-slate-300">{profile.headline}</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
            {Array.isArray(profile.summary) ? profile.summary.join(' ') : profile.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {(profile.tags ?? []).map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button as="a" href="#projects">
              Lihat Portfolio <ArrowRight className="h-4 w-4" />
            </Button>

            <Button as="a" href={`mailto:${profile.email}`} variant="subtle">
              <Mail className="h-4 w-4" /> Email
            </Button>

            {profile.links?.github ? (
              <Button as="a" href={profile.links.github} target="_blank" rel="noreferrer" variant="ghost">
                GitHub
              </Button>
            ) : null}

            {profile.links?.linkedin ? (
              <Button as="a" href={profile.links.linkedin} target="_blank" rel="noreferrer" variant="ghost">
                LinkedIn
              </Button>
            ) : null}
          </div>

          <div className="mt-6 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <MapPin className="h-4 w-4" />
            {profile.location}
          </div>
        </div>

        <div className="lg:col-span-5">
          <Card className="p-6">
            <div className="flex justify-center">
              <img
                src={`${import.meta.env.BASE_URL}avatar.png`}
                alt={`${profile.name} photo`}
                className="h-36 w-36 rounded-full object-cover ring-2 ring-slate-200/70 dark:ring-white/10 sm:h-44 sm:w-44"
                loading="lazy"
              />
            </div>

            <CardHeader>
              <CardTitle>Quick Pitch</CardTitle>
              <CardText>
                I support and operate stable, secure, and maintainable IT systems in daily operations, with hands-on experience in monitoring, SLA-based incident handling, infrastructure readiness, and operational documentation.
              </CardText>
            </CardHeader>

            <div className="mt-3 grid gap-2">
              {(profile.highlights ?? []).map((h) => (
                <div
                  key={h.title}
                  className="rounded-xl border border-slate-200/70 bg-slate-900/5 p-4 text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{h.title}</div>
                  <div className="mt-1 text-sm text-slate-700 dark:text-slate-300">{h.text}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </Container>
  )
}

/* =========================
   ABOUT
========================= */
function About() {
  return (
    <Container id="about" className="scroll-mt-24 py-10">
      <SectionTitle title="About" subtitle="Who I am and how I work" />

      <div className="grid gap-8 md:grid-cols-2 items-start">
        <Card className="self-start">
          <CardHeader>
            <CardTitle>Working style</CardTitle>
            <CardText>
              I focus on building and operating reliable, secure, and well-documented systems. I prefer working with clear processes supported by SOPs, checklists, meaningful logs, and monitoring dashboards to ensure consistency and traceability in daily operations.
            </CardText>
          </CardHeader>

          <div className="px-6 pb-6">
            <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-300">
              <li className="list-none text-slate-600 dark:text-slate-400">My key priorities include:</li>
              <li>Maintaining availability, performance, security, and auditability in daily operations.</li>
              <li>Creating and maintaining clear documentation, including network topology, configurations, SOPs, and runbooks.</li>
              <li>Implementing actionable monitoring with useful alerts and basic root cause analysis (RCA).</li>
              <li>Applying lightweight automation for routine checks and operational reporting.</li>
              <li className="list-none text-slate-700 dark:text-slate-300">
                I value consistency and accountability, ensuring systems are traceable, easy to maintain, and smooth to hand over.
              </li>
            </ul>
          </div>
        </Card>

        <Card className="self-start">
  <CardHeader>
    <CardTitle>What I Do Best</CardTitle>
    <CardText>Core strengths I deliver consistently in operations and support.</CardText>
  </CardHeader>

  <div className="px-6 pb-6 grid gap-3">
    {[
      {
        title: '🖥 IT Infrastructure Operations',
        desc: 'Supporting enterprise & banking systems in 24/7 environments',
      },
      {
        title: '📡 System & Network Monitoring',
        desc: 'Proactive monitoring, incident detection, and escalation',
      },
      {
        title: '🌐 Network Troubleshooting (LAN / WAN)',
        desc: 'Ensuring stable connectivity across operational systems',
      },
      {
        title: '💾 Backup & Recovery',
        desc: 'Data protection and business continuity support',
      },
      {
        title: '📋 SLA-Based Incident Handling',
        desc: 'Working with internal teams & external vendors',
      },
    ].map((item) => (
      <div
        key={item.title}
        className="rounded-xl border border-slate-200/70 bg-slate-900/5 p-4 dark:border-white/10 dark:bg-white/5"
      >
        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          {item.title}
        </div>
        <div className="mt-1 text-sm text-slate-700 dark:text-slate-300">
          {item.desc}
        </div>
      </div>
    ))}
  </div>
</Card>


      </div>
    </Container>
  )
}

/* =========================
   GENERIC PREMIUM CAROUSEL
   dipakai utk Skills & Projects
========================= */
function PremiumCarousel({ label, cards }) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const autoplay = useMemo(() => {
    if (prefersReducedMotion) return null
    return Autoplay({ delay: 5500, stopOnInteraction: false, stopOnMouseEnter: true }, (root) => root.parentElement)
  }, [prefersReducedMotion])

  const plugins = useMemo(() => (autoplay ? [autoplay] : []), [autoplay])

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' }, plugins)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [hasInteracted, setHasInteracted] = useState(false)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    const markInteracted = () => setHasInteracted(true)
    emblaApi.on('pointerDown', markInteracted)
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
      emblaApi.off('pointerDown', markInteracted)
    }
  }, [emblaApi, onSelect])

  const scrollPrev = useCallback(() => {
    if (!emblaApi) return
    setHasInteracted(true)
    emblaApi.scrollPrev()
  }, [emblaApi])

  const scrollNext = useCallback(() => {
    if (!emblaApi) return
    setHasInteracted(true)
    emblaApi.scrollNext()
  }, [emblaApi])

  const scrollTo = useCallback(
    (i) => {
      if (!emblaApi) return
      setHasInteracted(true)
      emblaApi.scrollTo(i)
    },
    [emblaApi]
  )

  const onKeyDown = useCallback(
    (e) => {
      if (!emblaApi) return
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        scrollPrev()
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        scrollNext()
      }
    },
    [emblaApi, scrollPrev, scrollNext]
  )

  const total = cards.length
  const current = selectedIndex + 1

  return (
    <div className="w-full">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-xs text-slate-500 dark:text-slate-400">
          <span className="font-medium text-slate-800 dark:text-slate-200">{current}</span>
          <span className="px-1 text-slate-400 dark:text-slate-500">/</span>
          <span className="text-slate-600 dark:text-slate-400">{total}</span>
          <span className="ml-2 text-slate-500 dark:text-slate-500">{label}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={scrollPrev}
            className="rounded-full border border-slate-200/80 bg-slate-900/5 px-3 py-1 text-xs text-slate-700 transition hover:bg-slate-900/10 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={scrollNext}
            className="rounded-full border border-slate-200/80 bg-slate-900/5 px-3 py-1 text-xs text-slate-700 transition hover:bg-slate-900/10 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
          >
            Next
          </button>
        </div>
      </div>

      {!hasInteracted ? (
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-900/5 px-3 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
          <span className="inline-block animate-swipeHint">Swipe</span>
          <span className="text-slate-400 dark:text-slate-500">→</span>
        </div>
      ) : null}

      <div ref={emblaRef} className="overflow-hidden" tabIndex={0} onKeyDown={onKeyDown} aria-label={`${label} carousel`}>
        <div className="flex -ml-4">
          {cards.map((cardEl, i) => {
            const isActive = i === selectedIndex
            return (
              <div key={i} className="pl-4 flex-[0_0_92%] sm:flex-[0_0_78%]">
                <div
                  className={[
                    'transition-all duration-500 ease-out will-change-transform',
                    'cursor-grab active:cursor-grabbing select-none',
                    isActive ? 'opacity-100 blur-0 scale-[1.02]' : 'opacity-45 blur-[2px] scale-[0.98]',
                  ].join(' ')}
                >
                  {cardEl}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {cards.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={[
              'h-2 w-2 rounded-full transition-all',
              i === selectedIndex ? 'bg-slate-900/60 w-6 dark:bg-white/70' : 'bg-slate-900/20 dark:bg-white/20',
            ].join(' ')}
            aria-label={`Go to ${label} ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

/* =========================
   SKILLS
========================= */
function Skills() {
  const cards = (profile.skills ?? []).map((group) => (
    <Card key={group.title} className="h-full">
      <CardHeader>
        <CardTitle>{group.title}</CardTitle>
        {group.desc ? <CardText>{group.desc}</CardText> : null}
      </CardHeader>

      <div className="px-6 pb-6 grid gap-2">
        {(group.items ?? []).map((it) => (
          <div
            key={typeof it === 'string' ? it : `${it.name}-${it.level}`}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/70 bg-slate-900/5 px-4 py-3 text-sm dark:border-white/10 dark:bg-white/5"
          >
            <div className="font-medium text-slate-900 dark:text-slate-100">{typeof it === 'string' ? it : it.name}</div>
            {typeof it === 'string' ? null : <Badge className="bg-white/0">{it.level}</Badge>}
          </div>
        ))}
      </div>
    </Card>
  ))

  return (
    <Container id="skills" className="scroll-mt-24 py-10">
      <SectionTitle title="Skills" subtitle="Tools & capability" />

      <div className="md:hidden">
        <PremiumCarousel label="Skills" cards={cards} />
      </div>

      <div className="hidden md:grid md:grid-cols-2 gap-8 lg:gap-10">{cards}</div>
    </Container>
  )
}

/* =========================
   PROJECTS
========================= */
function Projects() {
  const cards = (profile.projects ?? []).map((p) => (
    <Card key={p.title} className="h-full">
      <CardHeader className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
            {p.kicker ?? 'Selected Work'}
          </div>
          {p.meta ? (
            <span className="rounded-full border border-slate-200/80 bg-white/70 px-2.5 py-1 text-[11px] leading-none text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
              {p.meta}
            </span>
          ) : null}
        </div>

        <div className="flex items-start justify-between gap-4">
          <CardTitle className="text-base sm:text-[17px] tracking-[-0.015em] text-slate-900 dark:text-slate-100">{p.title}</CardTitle>
          {p.badge ? (
            <span className="rounded-full border border-slate-200/80 bg-slate-900/5 px-2 py-1 text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
              {p.badge}
            </span>
          ) : null}
        </div>

        {p.desc ? <CardText className="text-slate-700 dark:text-slate-300 leading-relaxed">{p.desc}</CardText> : null}

        {p.focus ? (
          <div className="mt-1 rounded-2xl border border-slate-200/70 bg-slate-900/5 px-4 py-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            <span className="text-slate-600 dark:text-slate-400">Focus:</span> <span className="leading-relaxed">{p.focus}</span>
          </div>
        ) : null}
      </CardHeader>

      <div className="px-6 pb-6 pt-1">
        {Array.isArray(p.tags) && p.tags.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2.5">
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border px-3 py-1 text-xs leading-none border-slate-200/80 bg-white/70 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>
        ) : null}

        {(p.links?.demo || p.demo || p.links?.repo || p.link || p.repo) ? (
          <div className="mt-5 flex flex-wrap gap-3">
            {p.links?.demo || p.demo ? (
              <Button as="a" href={p.links?.demo ?? p.demo} target="_blank" rel="noreferrer">
                Demo <ArrowRight className="h-4 w-4" />
              </Button>
            ) : null}
            {p.links?.repo || p.link || p.repo ? (
              <Button as="a" href={p.links?.repo ?? p.link ?? p.repo} target="_blank" rel="noreferrer" variant="subtle">
                Repo
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </Card>
  ))

  return (
    <Container id="projects" className="scroll-mt-24 py-10">
      <SectionTitle title="Projects" subtitle="Selected Work" />

      <div className="md:hidden">
        <PremiumCarousel label="Projects" cards={cards} />
      </div>

      <div className="hidden md:grid md:grid-cols-2 gap-8 lg:gap-10">{cards}</div>
    </Container>
  )
}

/* =========================
   EXPERIENCE CAROUSEL (MOBILE)
========================= */
function ExperienceCarousel({ cards }) {
  return <PremiumCarousel label="Experience" cards={cards} />
}

/* =========================
   EXPERIENCE
========================= */
function Experience() {
  const cards = (profile.experience ?? []).map((e) => (
    <Card key={`${e.role}-${e.company}`} className="relative overflow-hidden">
      <div className="p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="text-lg font-semibold text-slate-900 dark:text-slate-100">{e.role}</div>
            <div className="mt-1 text-sm text-slate-700 dark:text-slate-300">
              <span className="font-medium">{e.company}</span>
              {e.location ? <span className="text-slate-500 dark:text-slate-400">{` • ${e.location}`}</span> : null}
            </div>

            {e.focus ? (
              <div className="mt-3 rounded-xl border border-slate-200/70 bg-slate-900/5 px-3 py-2 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                <span className="text-slate-600 dark:text-slate-400">Focus:</span> {e.focus}
              </div>
            ) : null}
          </div>

          <div className="text-sm text-slate-500 dark:text-slate-400">{e.period}</div>
        </div>

        <ul className="mt-4 grid gap-2 text-sm text-slate-700 dark:text-slate-300">
          {(e.points ?? []).map((x) => (
            <li key={x} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-slate-500/40 dark:bg-white/30" />
              <span className="leading-relaxed">{x}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  ))

  return (
    <Container id="experience" className="scroll-mt-24 py-10">
      <SectionTitle title="Experience" subtitle="Roles and responsibilities across operations and support." />

      <div className="md:hidden">
        <ExperienceCarousel cards={cards} />
      </div>

      <div className="hidden md:grid gap-6">{cards}</div>
    </Container>
  )
}

/* =========================
   EDUCATION
========================= */
function Education() {
  return (
    <Container id="education" className="scroll-mt-24 py-10">
      <SectionTitle title="Education" subtitle="Formal education and academic focus." />
      <div className="grid gap-6">
        {(profile.education ?? []).map((e) => (
          <Card key={`${e.degree}-${e.school}`}>
            <div className="p-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <div className="text-lg font-semibold text-slate-900 dark:text-slate-100">{e.degree}</div>
                  <div className="text-sm text-slate-700 dark:text-slate-300">{e.school}</div>
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-400">{e.period}</div>
              </div>
              {e.note ? <div className="mt-3 text-sm text-slate-700 dark:text-slate-300">{e.note}</div> : null}
            </div>
          </Card>
        ))}
      </div>
    </Container>
  )
}

/* =========================
   CERTIFICATIONS
========================= */
function Certifications() {
  const certs = profile.certifications ?? []
  return (
    <Container id="certifications" className="scroll-mt-24 py-10">
      <SectionTitle title="Certifications" subtitle="Sertifikasi & training" />
      <Card>
        <div className="px-4 py-4">
          <ul className="cert-list">
            {certs.map((cert, index) => {
              const isInProgress = cert.toLowerCase().includes('in progress')
              return (
                <li key={`${cert}-${index}`} className={`cert-item ${isInProgress ? 'cert-progress' : 'cert-done'}`}>
                  <span className="cert-icon">{isInProgress ? '⏳' : '✓'}</span>
                  <span className="cert-text">{cert}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </Card>
    </Container>
  )
}

/* =========================
   CONTACT
========================= */
function Contact() {
  return (
    <Container id="contact" className="scroll-mt-24 py-10">
      <SectionTitle title="Contact" subtitle="Let’s Connect" />
      <Card>
        <div className="p-6 grid gap-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <div className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Looking for IT support or exploring a potential opportunity?
            </div>
            <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">
              Feel free to reach out via email or LinkedIn. Please include a brief overview of the role, location, and key requirements.
            </div>
          </div>

          <div className="md:col-span-4 flex gap-3 md:justify-end">
            <Button as="a" href={`mailto:${profile.email}`}>
              <Mail className="h-4 w-4" /> Email
            </Button>
            {profile.links?.linkedin ? (
              <Button as="a" href={profile.links.linkedin} target="_blank" rel="noreferrer" variant="subtle">
                LinkedIn
              </Button>
            ) : null}
          </div>
        </div>
      </Card>
    </Container>
  )
}

/* =========================
   FOOTER
========================= */
function Footer() {
  return (
    <footer className="border-t border-slate-200/70 dark:border-white/10 py-10">
      <Container className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div className="text-sm text-slate-600 dark:text-slate-400">
          © {new Date().getFullYear()} {profile.name}. Built with React + Vite.
        </div>
        <div className="text-sm text-slate-600 dark:text-slate-400">Last updated: {profile.lastUpdated}</div>
      </Container>
    </footer>
  )
}

/* =========================
   APP
========================= */
export default function App() {
  const { theme, toggle } = useTheme()

  return (
    <div>
      <Navbar profile={profile} theme={theme} onToggleTheme={toggle} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  )
}
