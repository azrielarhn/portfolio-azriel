import clsx from 'clsx'

export function Container({ className, ...props }) {
  return (
    <div
      className={clsx('mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8', className)}
      {...props}
    />
  )
}

/**
 * Card — premium minimal:
 * - Light: putih bersih, border halus, shadow lembut
 * - Dark : glass, border halus, shadow dikurangi
 */
export function Card({ className, ...props }) {
  return (
    <div
      className={clsx(
        [
          'rounded-2xl border backdrop-blur',
          // Light mode (lebih jelas)
          'border-slate-200/70 bg-white/85 shadow-soft',
          // Dark mode (glass)
          'dark:border-white/10 dark:bg-white/5 dark:shadow-none',
        ].join(' '),
        className
      )}
      {...props}
    />
  )
}

export function CardHeader({ className, ...props }) {
  return <div className={clsx('px-6 pt-6', className)} {...props} />
}

export function CardContent({ className, ...props }) {
  return <div className={clsx('px-6 pb-6', className)} {...props} />
}

/** Title: selalu kontras */
export function CardTitle({ className, ...props }) {
  return (
    <h3
      className={clsx(
        'text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100',
        className
      )}
      {...props}
    />
  )
}

/** Text: light mode jangan pudar */
export function CardText({ className, ...props }) {
  return (
    <p
      className={clsx(
        'mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300',
        className
      )}
      {...props}
    />
  )
}

/**
 * Badge — kebaca di light, tetap soft di dark.
 * (Kamu bisa tetap override lewat className di App.jsx)
 */
export function Badge({ className, ...props }) {
  return (
    <span
      className={clsx(
        [
          'inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs',
          // Light
          'border-slate-200/80 bg-slate-900/5 text-slate-700',
          // Dark
          'dark:border-white/10 dark:bg-white/5 dark:text-slate-200',
        ].join(' '),
        className
      )}
      {...props}
    />
  )
}

export function Button({ as: Comp = 'button', className, variant = 'primary', ...props }) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-sky-400/60'

  const variants = {
    // Primary: tetap “corporate”
    primary:
      'bg-sky-600 hover:bg-sky-700 text-white shadow-sm shadow-sky-600/20 dark:bg-sky-500/90 dark:hover:bg-sky-500',

    // Ghost: jelas di light, tetap glass di dark
    ghost:
      'bg-slate-900/5 hover:bg-slate-900/10 border border-slate-200/70 text-slate-900 ' +
      'dark:bg-white/5 dark:hover:bg-white/10 dark:border-white/10 dark:text-slate-100',

    // Subtle: tombol “soft”
    subtle:
      'bg-white hover:bg-slate-50 border border-slate-200 notice-shadow text-slate-900 ' +
      'dark:bg-slate-950/40 dark:hover:bg-slate-950/60 dark:border-white/10 dark:text-slate-100',
  }

  return <Comp className={clsx(base, variants[variant], className)} {...props} />
}

/**
 * SectionTitle — subtitle/desc harus kebaca di light mode
 */
export function SectionTitle({ eyebrow, title, subtitle, desc }) {
  const finalDesc = subtitle ?? desc

  return (
    <div className="mb-6">
      {eyebrow ? (
        <div className="mb-2 text-xs font-semibold tracking-widest text-sky-700 dark:text-sky-300/90">
          {eyebrow}
        </div>
      ) : null}

      <h2 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-2xl">
        {title}
      </h2>

      {finalDesc ? (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {finalDesc}
        </p>
      ) : null}
    </div>
  )
}
