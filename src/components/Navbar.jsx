import React, { useEffect, useMemo, useState } from 'react'
import { Github, Linkedin, Menu, Moon, Sun, X } from 'lucide-react'
import { Button, Container } from './ui.jsx'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' }
]

export default function Navbar({ profile, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const links = useMemo(
    () => [
      { href: profile.links?.linkedin, label: 'LinkedIn', icon: Linkedin },
      { href: profile.links?.github, label: 'GitHub', icon: Github }
    ].filter((x) => typeof x.href === 'string' && x.href.trim().length > 0),
    [profile]
  )

  return (
    <div className="sticky top-0 z-50 border-b border-slate-900/10 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-slate-950/60">
      <Container className="flex items-center justify-between py-3">
        <a href="#" className="flex items-center gap-3">
          <img
            src={`${import.meta.env.BASE_URL}avatar.png`}
            alt="Avatar"
            className="h-9 w-9 rounded-full border border-slate-900/10 object-cover dark:border-white/10"
          />
          <div className="leading-tight">
            <div className="text-sm font-semibold">{profile.name}</div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">{profile.headline}</div>
          </div>
        </a>

        <div className="hidden items-center gap-3 md:flex">
          <nav className="flex items-center gap-4 text-sm text-slate-700 dark:text-slate-300">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="hover:text-slate-950 dark:hover:text-slate-100">
                {s.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              className="px-3"
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
            {links.map((l) => (
              <Button
                key={l.label}
                as="a"
                href={l.href}
                target="_blank"
                rel="noreferrer"
                variant="ghost"
                className="px-3"
                title={l.label}
              >
                <l.icon className="h-4 w-4" />
                <span className="hidden lg:inline">{l.label}</span>
              </Button>
            ))}
          </div>
        </div>

        <div className="md:hidden">
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="px-3" onClick={onToggleTheme} title="Toggle theme">
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button variant="ghost" className="px-3" onClick={() => setOpen((v) => !v)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </Container>

      {open ? (
        <div className="md:hidden">
          <Container className="pb-4">
            <div className="mt-3 rounded-2xl border border-slate-900/10 bg-white/70 p-3 dark:border-white/10 dark:bg-white/5">
              <nav className="grid gap-2 text-sm">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="rounded-xl px-3 py-2 text-slate-900 hover:bg-slate-900/5 dark:text-slate-200 dark:hover:bg-white/10"
                    onClick={() => setOpen(false)}
                  >
                    {s.label}
                  </a>
                ))}
              </nav>
              <div className="mt-3 flex gap-2">
                {links.map((l) => (
                  <Button
                    key={l.label}
                    as="a"
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    variant="subtle"
                    className="flex-1"
                  >
                    <l.icon className="h-4 w-4" />
                    {l.label}
                  </Button>
                ))}
              </div>
            </div>
          </Container>
        </div>
      ) : null}
    </div>
  )
}
